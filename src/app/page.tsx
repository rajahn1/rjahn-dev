import { Container } from "@/components/Container";
import Header from "@/components/Header";
import Image from "next/image";
import CursorName2 from "../../public/cursor-name2.svg";
import BallProject from "../../public/ball-project.svg";
import { projects } from "../../data";
import { faq } from "../../data";
import FAQ from "@/components/FAQ";
import ButtonZap from "@/components/ButtonZap";
import LogoGrayExtense from "../../public/logo-gray-extense.svg";
import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="bg-bg-main">
      <Header />

      <main>
        {/* HERO */}
        <section className="hero bg-bg-main p-16">
          <Container>
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-6 flex flex-col justify-center gap-14">
                <div className="flex flex-col gap-2">
                  <div>
                    <h2 className="text-white text-4xl">Olá, eu sou </h2>
                    <h2 className="text-green-main font-bold text-6xl">
                      Rafael Jahn
                    </h2>
                  </div>
                  <p className="text-gray-subtitle">
                    Desenvolvedor de Software com foco em Web, atualmente
                    trabalho na empresa Alfa People prestando serviços para
                    Microsoft. Desenvolvo sites dinâmicos e criativos, trazendo
                    uma experiência única para o usuário.
                  </p>
                </div>

                <div className="flex gap-12">
                  <Button label="Meus projetos" variant="secondary" />
                  <Button label="Contato" variant="primary" />
                </div>
              </div>

              <div className="col-span-5 col-start-8 relative">
                <Image
                  width={325.27}
                  height={403}
                  src={"/hero.png"}
                  alt="Image th"
                />
                <CursorName2 className="absolute top-96 left-72 cursor-name" />
              </div>
            </div>
          </Container>
        </section>

        <div className="w-screen h-44 relative">
          <Image src={"/banner.png"} alt="banner-skills" fill />
        </div>

        {/* PROJECTS */}
        <section className="bg-[url('/projects-bg.png')] bg-cover bg-no-repeat bg-center w-full p-16">
          <Container>
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-12 flex justify-between items-center">
                <div className="bg-green-main h-1 w-1/3"></div>
                <h2 className="text-green-main text-6xl font-petrona font-bold px-12">
                  {" "}
                  PROJETOS
                </h2>
                <div className="bg-green-main h-1 w-1/3"></div>
              </div>
              <div className="relative flex flex-col items-center justify-center col-span-10 mt-24 col-start-2">
                <Image
                  src={"/jez-salad.png"}
                  width={764}
                  height={653}
                  alt="jez salad"
                />
                <span>Jez Salad Landing Page</span>

                <div className="flex gap-4">
                  {projects.map((item) => (
                    <BallProject width="24" height="24" key={item.id} />
                  ))}
                </div>

                {/* ARROWS LEFT SVG*/}
                <svg
                  width="112"
                  height="81"
                  viewBox="0 0 112 81"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute right-full"
                >
                  <g id="arrows-left">
                    <g id="light-g-left">
                      <path
                        id="light-left"
                        opacity="0.6"
                        d="M34 42.0728C32.6667 41.303 32.6667 39.3785 34 38.6087L88.5114 7.13653C89.8447 6.36673 91.5114 7.32898 91.5114 8.86858V71.8129C91.5114 73.3525 89.8447 74.3147 88.5114 73.5449L34 42.0728Z"
                        fill="#00EA84"
                      />
                    </g>
                    <g id="dark-g-left">
                      <path
                        id="dark-2-left"
                        opacity="0"
                        d="M34 42.073C32.6667 41.3032 32.6667 39.3787 34 38.6089L88.5114 7.13678C89.8447 6.36697 91.5114 7.32923 91.5114 8.86883V71.8131C91.5114 73.3527 89.8447 74.315 88.5114 73.5452L34 42.073Z"
                        fill="#9D00FF"
                      />
                      <path
                        id="dark-1-left"
                        opacity="0.8"
                        d="M3 42.073C1.66667 41.3032 1.66667 39.3787 3 38.6089L57.5114 7.13677C58.8447 6.36697 60.5114 7.32922 60.5114 8.86883L60.5114 71.8131C60.5114 73.3527 58.8447 74.315 57.5114 73.5452L3 42.073Z"
                        fill="#9D00FF"
                      />
                    </g>
                  </g>
                </svg>

                {/* ARROWS RIGHT SVG*/}
                <svg
                  width="142"
                  height="111"
                  viewBox="0 0 142 111"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-[98%]"
                >
                  <g id="arrows-right">
                    <g id="light-g-right">
                      <path
                        id="light-right"
                        opacity="0.6"
                        d="M34.9362 23.6345C34.9363 22.0949 36.6029 21.1326 37.9363 21.9024L92.4476 53.3746C93.7809 54.1444 93.7809 56.0689 92.4476 56.8387L37.9362 88.3108C36.6029 89.0806 34.9362 88.1184 34.9362 86.5788L34.9362 23.6345Z"
                        fill="#00EA84"
                      />
                    </g>
                    <g id="dark-g-right">
                      <path
                        id="dark-2-right"
                        d="M66.1706 23.8688C66.1706 22.3292 67.8373 21.367 69.1706 22.1368L123.682 53.6089C125.015 54.3787 125.015 56.3032 123.682 57.073L69.1706 88.5452C67.8373 89.315 66.1706 88.3527 66.1706 86.8131L66.1706 23.8688Z"
                        fill="#9D00FF"
                        opacity="0.8"
                      />
                      <path
                        id="dark-1-right"
                        d="M34.9362 23.6345C34.9363 22.0949 36.6029 21.1326 37.9363 21.9024L92.4476 53.3746C93.7809 54.1444 93.7809 56.0689 92.4476 56.8387L37.9362 88.3108C36.6029 89.0806 34.9362 88.1184 34.9362 86.5788L34.9362 23.6345Z"
                        fill="#9D00FF"
                        opacity="0"
                      />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ SECTION */}
        <section className="mt-32 relative bg-bg-faq">
          <Container>
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-12 flex justify-between items-center">
                <div className="bg-green-main h-1 w-1/3"></div>
                <h2 className="text-green-main text-4xl"> FAQ</h2>
                <div className="bg-green-main h-1 w-1/3"></div>
              </div>
              <div className="flex flex-col col-span-12 gap-8 mt-8">
                {faq.map((item) => (
                  <FAQ question={item.question} key={item.id} />
                ))}
              </div>
            </div>
          </Container>
          <Image
            src={"/question-opacity-2.png"}
            alt="question blur"
            width={400}
            height={400}
            className="absolute top-5"
          />
          <Image
            src={"/question-opacity.png"}
            alt="question opacity"
            width={600}
            height={600}
            className="absolute top-20 right-0"
          />
        </section>

        {/* CONTACT/FOOTER */}
        <footer className="bg-bg-contact">
          <Container className="">
            <div className="grid grid-cols-12 gap-3">
              <div className="flex flex-col col-span-12 items-center">
                <span> Precisa de um site?</span>
                <h2 className="text-center text-8xl">Vamos começar</h2>
                <ButtonZap />
                <div className="flex gap-2">
                  <svg
                    width="35"
                    height="27"
                    viewBox="0 0 35 27"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.999829 6.35712L7.35838 9.88965C10.9034 11.8591 12.6759 12.8439 14.553 13.23C16.2144 13.5716 17.928 13.5716 19.5894 13.23C21.4665 12.8439 23.239 11.8591 26.784 9.88965L33.1426 6.35712M27.4283 25.9999H6.7141C4.71392 25.9999 3.71375 25.9999 2.94982 25.6106C2.27786 25.2683 1.73143 24.7219 1.38911 24.0499C0.999829 23.286 0.999829 22.2858 0.999829 20.2857V6.71427C0.999829 4.71409 0.999829 3.71399 1.38911 2.95003C1.73143 2.27801 2.27786 1.73166 2.94982 1.38927C3.71375 1 4.71392 1 6.7141 1H27.4283C29.4285 1 30.4286 1 31.1925 1.38927C31.8646 1.73166 32.4109 2.27801 32.7533 2.95003C33.1426 3.71399 33.1426 4.71408 33.1426 6.71427V20.2857C33.1426 22.2858 33.1426 23.286 32.7533 24.0499C32.4109 24.7219 31.8646 25.2683 31.1925 25.6106C30.4286 25.9999 29.4285 25.9999 27.4283 25.9999Z"
                      stroke="#F2F2F2"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-white font-bold">
                    rjahndev@gmail.com
                  </span>
                </div>
                <div className="relative">
                  <svg
                    width="1320"
                    height="2"
                    viewBox="0 0 1320 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 1L1320 1.00012"
                      stroke="#8C8C8C"
                      strokeWidth="2"
                    />
                  </svg>
                  <div className="flex flex-col gap-1  absolute top-5 left-0">
                    <LogoGrayExtense />
                    <span className="text-gray-subtitle">
                      {" "}
                      &copy; All rights reserved
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </main>
    </div>
  );
}
