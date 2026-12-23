import { SectionTitle } from "@/components/common/SectionTitle";
import { useEffect, useState } from "react";
import Heroimg from '@/assets/icons/Heroimg.png'
import { ChevronDown } from "lucide-react";


const HERO_TEXT = '프론트엔드 개발자 조민선입니다.'



export function HeroSection() {
  const [count, setCount] = useState(0);

  useEffect(()=>{
    if(count >=HERO_TEXT.length) return;
    const timer = setTimeout(()=> setCount((c)=> c+1),80);
    return ()=> clearTimeout(timer);
  },[count]); 

  const isDone = count >=HERO_TEXT.length;

  return (
    <SectionTitle>
      <div className="items-center">
        <p className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-2.5">안녕하세요</p>
        <h1 className=" text-2xl sm:text-3xl md:text-5xl font-bold leading-relaxed md:leading-tight break-keep">
          {HERO_TEXT.slice(0,count)}
          {!isDone && <span aria-hidden="true">|</span>}
        </h1>
        <p className="mt-2 font-semibold text-[10px] sm:text-sm md:text-[16px] leading-snug md:leading-tight break-keep ">사용자 경험을 중요시하고 성능 최적화에 관심이 많은 프론트엔드 개발자입니다.</p>
        <img src={Heroimg} alt="" className="mx-auto w-70  md:w-90 py-20 items-center"/>

        <a href="#about" className="w-fit mx-auto mt-20 rounded-lg px-6 py-3 font-bold bg-[#FCD503] flex items-center gap-1.5">About me <ChevronDown/> </a>
      </div>
    </SectionTitle>
  );
}
