import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Achievements() {
const [openSection, setOpenSection] = useState(null);

return ( 
<section
  id="achievements"
  className="py-20 px-6 pb-32 bg-[#020617] text-white"
>
 <div className="max-w-6xl mx-auto"> <h2 className="text-4xl md:text-6xl font-bold mb-3">
Achievements </h2>


<div className="w-40 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent mt-4 mb-12"></div>
    {/* Top Cards */}
    <div className="grid md:grid-cols-2 gap-8 items-start">

      {/* Research Paper */}
      <div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden flex flex-col
hover:border-cyan-400
hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
transition-all duration-300">
        <button
          onClick={() =>
            setOpenSection(
              openSection === "research" ? null : "research"
            )
          }
          className="w-full p-6 flex justify-between items-center"
        >
          <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-cyan-400">
              📄 Research Paper
            </h3>

           
          </div>

          {openSection === "research" ? (
            <ChevronUp className="text-cyan-400" />
          ) : (
            <ChevronDown className="text-cyan-400" />
          )}
        </button>

        {openSection === "research" && (
          <div className="px-6 pb-6 border-t border-slate-700">
            <h4 className="text-cyan-400 font-semibold mt-5 mb-3">
              EthicalPay V2
            </h4>

            <p className="text-slate-300 leading-relaxed">
              EthicalPay V2 is a developer-centric simulated payment
              gateway platform that enables secure transaction testing,
              webhook validation, payment flow debugging, and failure
              prediction without using real financial data.
            </p>

            <h5 className="text-cyan-400 mt-5 mb-2 font-medium">
              Key Features
            </h5>

            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li>Simulated Payment Gateway</li>
              <li>Real-Time Transaction Debugging</li>
              <li>Webhook Testing & Validation</li>
              <li>Smart Failure Prediction</li>
              <li>Developer-Friendly Dashboard</li>
            </ul>
          </div>
        )}
      </div>

      {/* Sports Achievement */}
      <div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden flex flex-col
hover:border-cyan-400
hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
transition-all duration-300">
        <button
          onClick={() =>
            setOpenSection(
              openSection === "sports" ? null : "sports"
            )
          }
          className="w-full p-6 flex justify-between items-center"
        >
          <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-cyan-400">
              🏅 Sports Achievement
            </h3>

          
          </div>

          {openSection === "sports" ? (
            <ChevronUp className="text-cyan-400" />
          ) : (
            <ChevronDown className="text-cyan-400" />
          )}
        </button>
      </div>

    </div>

    {/* Sports Cards */}
    {openSection === "sports" && (
      <div className="grid md:grid-cols-3 gap-6 mt-10 items-stretch">
       {/* Fencing */}

<div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden flex flex-col
hover:border-cyan-400
hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
transition-all duration-300">

<div className="flex justify-center pt-8">
  <img
    src="/achievement/fencing.jpg"
    alt="Fencing Medal"
    className="
    w-40 h-40
    md:w-56 md:h-56
    object-cover
    rounded-full
    border-2 border-cyan-500
    shadow-[0_0_10px_rgba(34,211,238,0.25)]
    transition-all duration-300
    hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
    hover:border-cyan-300
    hover:scale-105
    "
    
  />
</div>

<div className="p-8">
  <h3 className="text-4xl font-bold text-cyan-400 text-center mb-8">
    ⚔️ Fencing
  </h3>

  <div>
  <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-400/40 to-transparent mb-6"></div>
<h4 className="text-cyan-400 font-semibold text-xl mb-4">
   Achievements
</h4>

<ul className="space-y-3 text-slate-300">
  <li> Gold Medal – Division Level Championship</li>
  <li> Bronze Medal – State Level Championship</li>
  <li> Selected for Mini Olympic Competition</li>
</ul>

<h4 className="text-cyan-400 font-semibold text-xl mt-8 mb-4">
   Skills Developed
</h4>

<ul className="space-y-2 text-slate-300">
  <li>• Discipline</li>
  <li>• Strategic Thinking</li>
  <li>• Quick Decision Making</li>
  <li>• Competitive Mindset</li>
</ul>
</div>


</div>
</div>

{/* Cycle Polo */}

<div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden flex flex-col
hover:border-cyan-400
hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
transition-all duration-300">

<div className="flex justify-center pt-8">
  <img
    src="/achievement/cyclepolo.jpg"
    alt="Cycle Polo Medal"
    className="
    w-40 h-40
    md:w-56 md:h-56
    object-cover
    rounded-full
    border-2 border-cyan-500
    shadow-[0_0_10px_rgba(34,211,238,0.25)]
    transition-all duration-300
    hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
    hover:border-cyan-300
    hover:scale-105
    "
  />
</div>

<div className="p-8">
  <h3 className="text-3xl font-bold text-cyan-400 text-center mb-8">
    🚴 Cycle Polo
  </h3>


  <div>
  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>
<h4 className="text-cyan-400 font-semibold text-xl mb-4">
   Achievement
</h4>

<ul className="space-y-3 text-slate-300">
  <li> Silver Medal – Gondia District Cycle Polo Competition</li>
</ul>

<h4 className="text-cyan-400 font-semibold text-xl mt-8 mb-4">
   Skills Developed
</h4>

<ul className="space-y-2 text-slate-300">
  <li>• Teamwork</li>
  <li>• Coordination</li>
  <li>• Endurance</li>
  <li>• Leadership</li>
</ul>
</div>


</div>
</div>

{/* Jump Rope */}

<div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden flex flex-col
hover:border-cyan-400
hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
transition-all duration-300">

<div className="flex justify-center pt-8">
  <img
    src="/achievement/jumprope.jpg"
    alt="Jump Rope Medal"
    className="
w-40 h-40
md:w-56 md:h-56
object-cover
rounded-full
border-2 border-cyan-500
shadow-[0_0_10px_rgba(34,211,238,0.25)]
transition-all duration-300
hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
hover:border-cyan-300
hover:scale-105
"
  />
</div>

<div className="p-8">
  <h3 className="text-3xl font-bold text-cyan-400 text-center mb-8">
    🪢 Jump Rope
  </h3>


  <div>
  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>
<h4 className="text-cyan-400 font-semibold text-xl mb-4">
   Achievement
</h4>

<ul className="space-y-3 text-slate-300">
  <li>Silver Medal – District & State Level Competition</li>
</ul>

<h4 className="text-cyan-400 font-semibold text-xl mt-8 mb-4">
   Skills Developed
</h4>

<ul className="space-y-2 text-slate-300">
  <li>• Agility</li>
  <li>• Concentration</li>
  <li>• Fitness</li>
  <li>• Consistency</li>
</ul>
</div>


</div>
</div>


      </div>
    )}
  </div>
</section>


);
}
