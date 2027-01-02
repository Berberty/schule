// Raue Oberfläche aus räumlichem Rauschen, auf der Grafikkarte gerechnet: fein gekörnt statt glatt wie Plastik
// Aus keime/site/szene.js übernommen
export function rau(m, fein, stark, maske) {
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 vOrt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vOrt = position;');
    s.fragmentShader = `varying vec3 vOrt;uniform mat3 normalMatrix;
float hz(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ra(vec3 p){p+=40.;return .55*rz(p)+.3*rz(p*2.3)+.15*rz(p*5.1);}
` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n float raw=ra(vOrt*${fein.toFixed(1)}),dort=${maske ? 'smoothstep(.06,.4,diffuseColor.g)' : '1.'}; diffuseColor.rgb*=mix(1.,.62+.72*raw,dort*${maske ? '.2' : '1.'});`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n {vec3 q=vOrt*${fein.toFixed(1)};float h=.06;vec3 gr=vec3(ra(q+vec3(h,0,0)),ra(q+vec3(0,h,0)),ra(q+vec3(0,0,h)))-raw;gr=normalMatrix*gr/h;gr-=normal*dot(gr,normal);normal=normalize(normal-${stark.toFixed(2)}*dort*gr);}`);
  };
  m.customProgramCacheKey = () => 'rau' + fein + '/' + stark + !!maske; return m;
}
