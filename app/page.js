'use client';
import {useState} from 'react';

const brl=v=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v||0);

export default function Page(){

const url = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const isAdmin = url?.get('admin') === 'true';

const [credito,setCredito]=useState(400000);
const [mes,setMes]=useState(12);
const [prazo]=useState(222);
const [parcelaBase]=useState(1600);
const [parcelaCheia]=useState(2500);
const [incc]=useState(0.06);
const [aluguel,setAluguel]=useState(2500);

const anos=Math.floor((mes-1)/12);
const fator=Math.pow(1+incc,anos);

const parcelaAtual=parcelaBase*fator;
const parcelaPos=parcelaCheia*fator;

const creditoCorrigido=credito*fator;
const investimento=parcelaAtual*mes;

const patrimonio=creditoCorrigido;
const fluxo=aluguel-parcelaPos;

return(
<div style={{background:"#020617",minHeight:"100vh",color:"#fff",padding:24}}>

<h1 style={{fontSize:34}}>Simulação Patrion</h1>

<div style={{marginTop:20}}>
<label>Valor do imóvel</label>
<input type="number" value={credito} onChange={e=>setCredito(+e.target.value)} style={input}/>
</div>

<div style={{marginTop:20}}>
<label>Em quantos meses deseja contemplar?</label>
<input type="range" min="1" max={prazo} value={mes} onChange={e=>setMes(+e.target.value)} style={{width:"100%"}}/>
<div>{mes} meses</div>
</div>

<div style={{marginTop:20}}>
<label>Aluguel estimado</label>
<input type="number" value={aluguel} onChange={e=>setAluguel(+e.target.value)} style={input}/>
</div>

<div style={{marginTop:30,display:"grid",gap:12}}>

<div style={card}>
<b>Parcela inicial</b>
<div>{brl(parcelaAtual)}</div>
</div>

<div style={card}>
<b>Parcela após contemplação</b>
<div>{brl(parcelaPos)}</div>
</div>

<div style={card}>
<b>Crédito conquistado</b>
<div>{brl(creditoCorrigido)}</div>
</div>

<div style={{...card,color:"#86efac"}}>
<b>Renda estimada</b>
<div>{brl(aluguel)}</div>
</div>

<div style={{...card,color: fluxo>=0?"#86efac":"#fda4af"}}>
<b>Fluxo mensal</b>
<div>{brl(fluxo)}</div>
</div>

<div style={{...card,fontSize:20}}>
<b>Patrimônio projetado</b>
<div>{brl(patrimonio)}</div>
</div>

</div>

<button style={cta}>Falar com especialista</button>

{isAdmin && (
<div style={{marginTop:40,opacity:0.6}}>
<h3>Modo consultor</h3>
<div>INCC: {incc}</div>
<div>Anos corrigidos: {anos}</div>
<div>Investimento: {brl(investimento)}</div>
</div>
)}

</div>
)
}

const input={width:"100%",padding:12,marginTop:6,background:"#020617",color:"#fff",border:"1px solid #334155",borderRadius:8}
const card={background:"#020617",border:"1px solid #334155",padding:16,borderRadius:12}
const cta={marginTop:30,padding:16,width:"100%",background:"#f5d7a0",border:"none",borderRadius:10}
