import githubIcon from '@/assets/icons/GitHub_Invertocat_Black.svg'

export function Header() {
  return (
    <header className="sticky top-0 border-b border-gray-500 bg-white z-10">
      <div className="max-w-300 mx-auto px-4 md:px-0 flex justify-between py-6 items-center">
        <a href="" className="text-[18px] md:text-3xl font-semibold font-[Roboto]">
          PORTFOLIO
        </a>
        <nav className="flex gap-3 md:gap-10 text-sm md:text-xl font-[Roboto] items-center">
          <a href="#about" className="transition-[text-shadow,color] hover:text-black hover:[text-shadow:0_0_0.65px_currentColor]">About me</a>
          <a href="#skills" className="transition-[text-shadow,color] hover:text-black hover:[text-shadow:0_0_0.65px_currentColor]">Skills</a>
          <a href="#projects" className="transition-[text-shadow,color] hover:text-black hover:[text-shadow:0_0_0.65px_currentColor]">Projects</a>
          <a href="https://github.com/minsun0930" target="_blank" rel="noreferrer" className="transition-[text-shadow,color] hover:text-black hover:[text-shadow:0_0_0.65px_currentColor] flex justify-center items-center gap-1">
            <img src={githubIcon} alt="" className='w-4 h-4 md:w-6 md:h-6'/>
            <span>
              Github
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
