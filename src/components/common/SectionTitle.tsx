import type { ReactNode } from "react";

interface SectionTitleProps{
  title? : string;
  children:ReactNode;
}

export function SectionTitle({title,children}:SectionTitleProps) {
  return(
    <div className="py-28 flex flex-col justify-center text-center items-center w-full">
      {title &&
          <h2 className="mb-24 text-center font-bold text-4xl font-[Robto]">{title}</h2>
      }
      {children}
    </div>
  )
}