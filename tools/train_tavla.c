// Tavla yapay zekâsını kendi kendine oynatarak eğitir (TD öğrenme).
// gcc -O3 -march=native -ffast-math -pthread train_tavla.c -lm -o train && ./train 240 > ../js/tavla-net.js
#include <math.h>
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#define H 48
#define IN 196
typedef struct { int8_t me[26], op[26]; } Pos; // [0] toplanan, [1..24] kendi evine uzaklık, [25] kırık
typedef struct { float w[IN][H], bh[H], v[H][3], bo[3]; } Net;
static Net N; static double T0, DUR; static volatile long games;
static double now(void){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec+t.tv_nsec*1e-9;}
static inline uint64_t rnd(uint64_t*s){*s^=*s<<13;*s^=*s>>7;*s^=*s<<17;return *s;}
static int feat(const Pos*p,int*ix,float*x){int n=0;for(int s=0;s<2;s++){const int8_t*a=s?p->op:p->me;int o=s*98;
  for(int i=1;i<25;i++){int c=a[i];if(!c)continue;int k=o+(i-1)*4;if(c==1){ix[n]=k;x[n++]=1;}else{ix[n]=k+1;x[n++]=1;if(c>2){ix[n]=k+2;x[n++]=1;}if(c>3){ix[n]=k+3;x[n++]=(c-3)*.5f;}}}
  if(a[25]){ix[n]=o+96;x[n++]=a[25]*.5f;}if(a[0]){ix[n]=o+97;x[n++]=a[0]/15.f;}}return n;}
static void fwd(const Net*q,const int*ix,const float*x,int n,float*h,float*o){float z[H];memcpy(z,q->bh,sizeof z);
  for(int k=0;k<n;k++){const float*w=q->w[ix[k]];float f=x[k];for(int j=0;j<H;j++)z[j]+=w[j]*f;}
  float a[3]={q->bo[0],q->bo[1],q->bo[2]};for(int j=0;j<H;j++){h[j]=1/(1+expf(-z[j]));for(int c=0;c<3;c++)a[c]+=h[j]*q->v[j][c];}
  for(int c=0;c<3;c++)o[c]=1/(1+expf(-a[c]));}
static inline float eq(const float*o){return 2*o[0]-1+o[1]-o[2];}
static int step(Pos*p,int i,int d){if(p->me[i]<=0)return 0;if(p->me[25]&&i!=25)return 0;int t=i-d;
  if(t>0){int q=25-t;if(p->op[q]>1)return 0;p->me[i]--;p->me[t]++;if(p->op[q]==1){p->op[q]=0;p->op[25]++;}return 1;}
  for(int k=7;k<26;k++)if(p->me[k])return 0;if(t<0)for(int k=i+1;k<7;k++)if(p->me[k])return 0;p->me[i]--;p->me[0]++;return 1;}
typedef struct{Pos p[4000];int n,best;}List;
static void add(List*l,const Pos*p,int used){if(used<l->best)return;if(used>l->best){l->best=used;l->n=0;}
  for(int i=0;i<l->n;i++)if(!memcmp(&l->p[i],p,sizeof*p))return;if(l->n<4000)l->p[l->n++]=*p;}
static void dbl(List*l,Pos p,int d,int left,int used,int hi){int any=0;if(left)for(int i=hi;i>0;i--){Pos q=p;if(step(&q,i,d)){any=1;dbl(l,q,d,left-1,used+1,i==25?25:i);}}if(!any)add(l,&p,used);}
static void two(List*l,Pos p,int a,int b){for(int i=25;i>0;i--){Pos q=p;if(!step(&q,i,a))continue;int any=0;for(int j=25;j>0;j--){Pos r=q;if(step(&r,j,b)){any=1;add(l,&r,2);}}if(!any)add(l,&q,1);}}
static void gen(List*l,const Pos*p,int a,int b){l->n=0;l->best=0;if(a==b){dbl(l,*p,a,4,0,25);return;}
  if(a<b){int t=a;a=b;b=t;}two(l,*p,a,b);List*m=l;int n1=l->n,b1=l->best;(void)m;
  if(b1==2){two(l,*p,b,a);}else if(b1==1){ // tek zar oynanıyorsa büyüğü zorunlu; ama küçükle başlayıp ikisi de oynanabiliyor olabilir
    Pos sv[32];int k=n1<32?n1:32;memcpy(sv,l->p,k*sizeof(Pos));two(l,*p,b,a);if(l->best==1){memcpy(l->p,sv,k*sizeof(Pos));l->n=k;}}
  else{two(l,*p,b,a);if(!l->best){l->p[0]=*p;l->n=1;}}}
static void start(Pos*p){memset(p,0,sizeof*p);p->me[24]=p->op[24]=2;p->me[13]=p->op[13]=5;p->me[8]=p->op[8]=3;p->me[6]=p->op[6]=5;}
static float after(const Net*q,const Pos*p,Pos*y,float*o){if(p->me[0]==15){o[0]=1;o[1]=p->op[0]==0;o[2]=0;return 1+o[1];}
  memcpy(y->me,p->op,26);memcpy(y->op,p->me,26);int ix[64];float x[64],h[H],r[3];int n=feat(y,ix,x);fwd(q,ix,x,n,h,r);o[0]=1-r[0];o[1]=r[2];o[2]=r[1];return eq(o);}
static void*work(void*arg){uint64_t s=(uint64_t)(intptr_t)arg*0x9E3779B97F4A7C15ull+88172645463325252ull;List*l=malloc(sizeof*l);
  while(1){double f=(now()-T0)/DUR;if(f>=1)break;float lr=.12f*powf(.02f,(float)f);
    for(int g=0;g<50;g++){Pos x;start(&x);for(int t=0;t<600;t++){int a=rnd(&s)%6+1,b=rnd(&s)%6+1;gen(l,&x,a,b);float bv=-9,bo[3]={0};int bi=0;Pos y;
        for(int i=0;i<l->n;i++){float o[3];float v=after(&N,&l->p[i],&y,o);if(v>bv){bv=v;bi=i;memcpy(bo,o,sizeof o);}}
        int ix[64];float fx[64],h[H],o[3];int n=feat(&x,ix,fx);fwd(&N,ix,fx,n,h,o);float e[3],gh[H];
        for(int c=0;c<3;c++)e[c]=lr*(bo[c]-o[c]);
        for(int j=0;j<H;j++){gh[j]=0;for(int c=0;c<3;c++){gh[j]+=e[c]*N.v[j][c];}gh[j]*=h[j]*(1-h[j]);for(int c=0;c<3;c++)N.v[j][c]+=e[c]*h[j];N.bh[j]+=gh[j];}
        for(int c=0;c<3;c++)N.bo[c]+=e[c];for(int k=0;k<n;k++){float*w=N.w[ix[k]];for(int j=0;j<H;j++)w[j]+=gh[j]*fx[k];}
        if(l->p[bi].me[0]==15)break;Pos m=l->p[bi];memcpy(x.me,m.op,26);memcpy(x.op,m.me,26);}
      __sync_fetch_and_add(&games,1);}}
  free(l);return 0;}
static float match(const Net*A,const Net*B,int n){uint64_t s=12345;List*l=malloc(sizeof*l);float pts=0;for(int g=0;g<n;g++){Pos x;start(&x);int w=g&1;while(1){int a=rnd(&s)%6+1,b=rnd(&s)%6+1;gen(l,&x,a,b);float bv=-9;int bi=0;Pos y;for(int i=0;i<l->n;i++){float o[3],v=after(w?A:B,&l->p[i],&y,o);if(v>bv){bv=v;bi=i;}}Pos m=l->p[bi];if(m.me[0]==15){float k=m.op[0]?1:2;pts+=w?k:-k;break;}memcpy(x.me,m.op,26);memcpy(x.op,m.me,26);w^=1;}}free(l);return pts/n;}
int main(int c,char**v){DUR=c>1?atof(v[1]):60;uint64_t s=99;float*f=(float*)&N;for(size_t i=0;i<sizeof N/4;i++)f[i]=((rnd(&s)%2000)/1000.f-1)*.1f;T0=now();
  double full=DUR;static Net old;DUR=full;pthread_t t[2];for(int i=0;i<2;i++)pthread_create(t+i,0,work,(void*)(intptr_t)(i+1));
  double marks[]={.05,.2,.5};int k=0;static Net snap[3];while(k<3){struct timespec z={0,50000000};nanosleep(&z,0);if((now()-T0)/DUR>marks[k])snap[k++]=N;}
  for(int i=0;i<2;i++)pthread_join(t[i],0);(void)old;fprintf(stderr,"%ld el\n",games);
  for(k=0;k<3;k++)fprintf(stderr,"son ağ - %%%.0f anındaki ağ: el başına %+.3f puan\n",marks[k]*100,match(&N,&snap[k],20000));
  printf("// tools/train_tavla.c tarafından üretildi\nself.TAVLA_NET={h:%d,q:%d,w:[",H,1000);
  for(size_t i=0;i<sizeof N/4;i++)printf("%s%d",i?",":"",(int)lrintf(f[i]*1000));printf("]};\n");
  // JS ile karşılaştırma için başlangıç konumunun değeri
  Pos p;start(&p);int ix[64];float x[64],h[H],o[3];int n=feat(&p,ix,x);fwd(&N,ix,x,n,h,o);fprintf(stderr,"baslangic %f %f %f\n",o[0],o[1],o[2]);return 0;}
