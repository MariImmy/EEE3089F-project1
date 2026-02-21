//input and output divs
const inputPanel=document.getElementById('inputPanel');
const imageBox=document.getElementById("imageBox");

//attach images to image buttons
document.getElementById("Lumped").addEventListener("click", function(){
inputPanel.innerHTML="";
imageBox.innerHTML="";
imageBox.innerHTML=`<img src="img/lumped model.png"/>`;

});

document.getElementById("coaxial").addEventListener("click", function(){
inputPanel.innerHTML="";
imageBox.innerHTML="";
imageBox.innerHTML=`<img src="img/coaxial.png"/>`;


});

document.getElementById("twowire").addEventListener("click", function(){
inputPanel.innerHTML="";
imageBox.innerHTML="";
imageBox.innerHTML=`<img src="img/twowires.png"/>`;

});

document.getElementById("parallel").addEventListener("click", function(){
inputPanel.innerHTML="";
imageBox.innerHTML="";
imageBox.innerHTML=`<img src="img/parallel.png"/>`;

});




//get calculation buttons
const Coaxial=document.getElementById("Coaxial");
const Parallel=document.getElementById("Parallel");
const TwoWire=document.getElementById("TwoWire");



//attaching events to calculation buttons
Coaxial.addEventListener('click',onCoaxialClick);
Parallel.addEventListener('click',onParallelClick);
TwoWire.addEventListener('click',onTwoWireClick);



//define enter buttons for each calculations 
function enterCoaxialHandler(){

 imageBox.innerHTML = "";

  // Read values
  const a = parseFloat(document.getElementById("a").value);
  const b = parseFloat(document.getElementById("b").value);
  const mu_c = parseFloat(document.getElementById("mu_c").value);
  const mu = parseFloat(document.getElementById("mu").value);
  const sigma_c = parseFloat(document.getElementById("sigma_c").value);
  const sigma = parseFloat(document.getElementById("sigma").value);
  const f = parseFloat(document.getElementById("freq").value);
  const e = parseFloat(document.getElementById("epilson").value);

  // Validate to avoid 0
  if (!(a > 0 && b > 0 && b > a&&sigma_c>0)) {
    imageBox.innerHTML = `<p class="hint">Error: need a &gt; 0, b &gt; 0, and b &gt; a.</p>`;
    return;
  }
//Calculating Rs
const Rs= Math.sqrt(Math.PI*mu_c*f/sigma_c);
  // Resistance
  const R = (Rs/(2*Math.PI))*(1/a)+(1/b);

  //Calculating Induction
  const L=(mu/(2*Math.PI))*Math.log(b/a);

  //Calculating Conductance
  const G=2*Math.PI*sigma/(Math.log(b/a));

  //Calculating Capacitance
  const C=(2*Math.PI*e)/Math.log(b/a);

  // Show the result in imageBox (your single output box)
  imageBox.innerHTML = `
    <p><strong>Results:</strong></p>
    <p>Resistance' = <code>${R.toExponential(6)}</code> Ω/m</p>
    <p> Inductance'= <code>${L.toExponential(6)}</code> H/m</p>
    <p>Conductance' = <code>${G.toExponential(6)}</code> S/m</p>
    <p>Capacitance' = <code>${C.toExponential(6)}</code> F/m</p>
  `;

}

function enterParallelHandler(){
 imageBox.innerHTML = "";

  // Read values
  const w = parseFloat(document.getElementById("w").value);
  const h = parseFloat(document.getElementById("h").value);
  const mu_c = parseFloat(document.getElementById("mu_c").value);
  const mu = parseFloat(document.getElementById("mu").value);
  const sigma_c = parseFloat(document.getElementById("sigma_c").value);
  const sigma = parseFloat(document.getElementById("sigma").value);
  const f = parseFloat(document.getElementById("freq").value);
  const e = parseFloat(document.getElementById("epilson").value);

  // Validate to avoid 0
  if (!(w > 0 && h > 0 )) {
    imageBox.innerHTML = `<p class="hint">Error: need w>0, h>0 and μ, ε, μc, σc, f > 0.</p>`;
    return;
  }
//Calculating Rs
const Rs= Math.sqrt(Math.PI*mu_c*f/sigma_c);

//Calculating R
const R=2*Rs/w;

//Calculating L
const L=mu*h/w;

//Calculating G
const G=sigma*w/h;

//Calculating C
const C=e*w/h;
   // Show the result in imageBox (your single output box)
  imageBox.innerHTML = `
    <p><strong>Results:</strong></p>
    <p>Resistance' = <code>${R.toExponential(6)}</code> Ω/m</p>
    <p> Inductance'= <code>${L.toExponential(6)}</code> H/m</p>
    <p>Conductance' = <code>${G.toExponential(6)}</code> S/m</p>
    <p>Capacitance' = <code>${C.toExponential(6)}</code> F/m</p>`;

}

function enterTwoWireHandler(){
     imageBox.innerHTML = "";

  // Read values
  const d = parseFloat(document.getElementById("d").value);
  const D = parseFloat(document.getElementById("D").value);
  const mu_c = parseFloat(document.getElementById("mu_c").value);
  const mu = parseFloat(document.getElementById("mu").value);
  const sigma_c = parseFloat(document.getElementById("sigma_c").value);
  const sigma = parseFloat(document.getElementById("sigma").value);
  const f = parseFloat(document.getElementById("freq").value);
  const e = parseFloat(document.getElementById("epilson").value);

  // Validate to avoid 0
  if (!(d > 0 && D > 0 && D>d)) {
    imageBox.innerHTML = `<p class="hint">Error: need D>d>0 and μ, ε, μc, σc, f > 0.</p>`;
    return;
  }
//check if d and D sqrt in denominator give a non zero value before moving on
const term = Math.log(D/d) + ((D/d)*(D/d) - 1)/2;
if (!(term > 0)) {
    imageBox.innerHTML = `<p class="hint">Error: term = ln(D/d) + ((D/d)^2−1)/2 must be > 0.</p>`;
    return;
  }

//Calculating Rs
const Rs= Math.sqrt(Math.PI*mu_c*f/sigma_c);

//Calculating R
const R=2*Rs/(Math.PI*d);

//Calculating L
const L=(mu/Math.PI)*Math.log((D/d)+Math.sqrt(((D/d)^2)-1));

//Calculating G
const G=(sigma*Math.PI)/Math.log((D/d)+Math.sqrt(((D/d)^2)-1));

//Calculating C
const C=(e*Math.PI)/Math.log((D/d)+Math.sqrt(((D/d)^2)-1));;
   // Show the result in imageBox (your single output box)
  imageBox.innerHTML = `
    <p><strong>Results:</strong></p>
    <p>Resistance' = <code>${R.toExponential(6)}</code> Ω/m</p>
    <p> Inductance'= <code>${L.toExponential(6)}</code> H/m</p>
    <p>Conductance' = <code>${G.toExponential(6)}</code> S/m</p>
    <p>Capacitance' = <code>${C.toExponential(6)}</code> F/m</p>`;
}



//define events attached to buttons
function onCoaxialClick(){
    imageBox.innerHTML = '';
    inputPanel.innerHTML="";
    inputPanel.innerHTML=`
    <div class="row">
      <label for="a">Enter Inner Radius(m)</label>
      <input id="a" type="number" step="any" placeholder="e.g., 0.001">
    </div>

    <div class="row">
      <label for="b">Enter Outer Radius(m)</label>
      <input id="a" type="number" step="any" placeholder="e.g., 0.001">
    </div>

    <div class="row">
      <label for="freq">Enter Frequency(Hz)</label>
      <input id="freq" type="number" step="any" placeholder="e.g., 1e9">
    </div>

    <div class="row">
      <label for="sigma_c">Enter Electrical Conductivity of Conductor(S/m)</label>
      <input id="sigma_c" type="number" step="any" placeholder="e.g., 5.8e7">
    </div>

    <div class="row">
      <label for="sigma">Enter Dielectric Conductivity(S/m)</label>
      <input id="sigma" type="number" step="any" placeholder="e.g., 0">
    </div>

    <div class="row">
      <label for="mu_c">Enter Conductor Permeability(H/m)</label>
      <input id="mu_c" type="number" step="any" placeholder="e.g., 1.2566e-6">
    </div>

    <div class="row">
      <label for="mu">Enter Dielectric Permeability(H/m)</label>
      <input id="mu" type="number" step="any" placeholder="e.g., 1.2566e-6">
    </div>

    

    <div class="row">
      <label for="epilson">Enter Dielectric Permittivity(F/m)</label>
      <input id="epilson" type="number" step="any" placeholder="e.g., 8.854e-12">
    </div>

    <div class="actions">
      <button id="enterCoaxial" class="enter">Enter</button>
    </div>
  `;

  const enterCoaxial=document.getElementById("enterCoaxial");
  enterCoaxial.addEventListener('click', enterCoaxialHandler);


};


function onParallelClick(){
    imageBox.innerHTML = '';
    inputPanel.innerHTML="";

inputPanel.innerHTML=`
    <div class="row">
      <label for="h">Enter Distance Between The Two Plates(m)</label>
      <input id="h" type="number" step="any" placeholder="e.g., 0.001">
    </div>

    <div class="row">
      <label for="w">Enter Width Of One Plate(m)</label>
      <input id="w" type="number" step="any" placeholder="e.g., 0.001">
    </div>

    <div class="row">
      <label for="freq">Enter Frequency(Hz)</label>
      <input id="freq" type="number" step="any" placeholder="e.g., 1e9">
    </div>

    <div class="row">
      <label for="sigma_c">Enter Electrical Conductivity of Conductor(S/m)</label>
      <input id="sigma_c" type="number" step="any" placeholder="e.g., 5.8e7">
    </div>

    <div class="row">
      <label for="sigma">Enter Dielectric Conductivity(S/m)</label>
      <input id="sigma" type="number" step="any" placeholder="e.g., 0">
    </div>

    <div class="row">
      <label for="mu_c">Enter Conductor Permeability(H/m)</label>
      <input id="mu_c" type="number" step="any" placeholder="e.g., 1.2566e-6">
    </div>

    <div class="row">
      <label for="mu">Enter Dielectric Permeability(H/m)</label>
      <input id="mu" type="number" step="any" placeholder="e.g., 1.2566e-6">
    </div>

    

    <div class="row">
      <label for="epilson">Enter Dielectric Permittivity(F/m)</label>
      <input id="epilson" type="number" step="any" placeholder="e.g., 8.854e-12">
    </div>

    <div class="actions">
      <button id="enterParallel" class="enter">Enter</button>
    </div>
  `;

  const enterParallel=document.getElementById("enterParallel");
  enterParallel.addEventListener('click', enterParallelHandler);

};


function onTwoWireClick(){
imageBox.innerHTML = '';
inputPanel.innerHTML="";
inputPanel.innerHTML=`
    <div class="row">
      <label for="D">Enter Distance Between Wire Centres(m)</label>
      <input id="D" type="number" step="any" placeholder="e.g., 0.001">
    </div>

    <div class="row">
      <label for="d">Enter Diameter Of Wire(m)</label>
      <input id="d" type="number" step="any" placeholder="e.g., 0.001">
    </div>

    <div class="row">
      <label for="freq">Enter Frequency(Hz)</label>
      <input id="freq" type="number" step="any" placeholder="e.g., 1e9">
    </div>

    <div class="row">
      <label for="sigma_c">Enter Electrical Conductivity of Conductor(S/m)</label>
      <input id="sigma_c" type="number" step="any" placeholder="e.g., 5.8e7">
    </div>

    <div class="row">
      <label for="sigma">Enter Dielectric Conductivity(S/m)</label>
      <input id="sigma" type="number" step="any" placeholder="e.g., 0">
    </div>

    <div class="row">
      <label for="mu_c">Enter Conductor Permeability(H/m)</label>
      <input id="mu_c" type="number" step="any" placeholder="e.g., 1.2566e-6">
    </div>

    <div class="row">
      <label for="mu">Enter Dielectric Permeability(H/m)</label>
      <input id="mu" type="number" step="any" placeholder="e.g., 1.2566e-6">
    </div>

    

    <div class="row">
      <label for="epilson">Enter Dielectric Permittivity(F/m)</label>
      <input id="epilson" type="number" step="any" placeholder="e.g., 8.854e-12">
    </div>

    <div class="actions">
      <button id="enterTwoWire" class="enter">Enter</button>
    </div>
  `;

  const enterTwoWire=document.getElementById("enterTwoWire");
  enterTwoWire.addEventListener('click', enterTwoWireHandler);

};




