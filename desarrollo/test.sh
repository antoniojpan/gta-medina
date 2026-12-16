(cat testhead; sed 's/const renderer=new T.WebGLRenderer.*/const renderer={shadowMap:{},setSize:noop,setPixelRatio:noop,render:noop}/' main.js;cat testtail) >test.js
node_modules/.bin/esbuild test.js --bundle --platform=node --outfile=verify.cjs && node verify.cjs
