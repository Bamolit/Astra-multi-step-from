import { Background } from "@/components/Background";
import { RegisterForm } from "@/components/register/RegisterForm";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gray-600">
      {/* <Background /> */}

      <header className="relative z-10 mt-4 mr-27 ml-27 max-lg:mx-5">
        <div className="flex items-center gap-2.5">
          <img src="/favicon.ico" alt="Astra logo" className="w-8 h-8" />
          <div className="text-white text-2xl font-semibold">Astra</div>
        </div>

        <div className="border border-[#BCA0DA2B] mt-3" />
      </header>

      <div className="relative z-10 flex w-full h-auto min-h-[calc(100vh-80px)] justify-center items-center gap-60 max-lg:flex-col max-lg:gap-10 max-lg:px-5 max-lg:py-10">
        <div className="flex flex-col gap-40 justify-center max-lg:gap-6 max-lg:w-full max-lg:max-w-139">
          <div className="text-[59px] w-139 h-59 text-white max-lg:w-full max-lg:h-auto max-lg:text-[32px] sm:max-lg:text-[44px]">
            Every great story begins with a name. Let this be the start of yours.
          </div>

          <div className="text-[15px] h-9 w-92 text-white max-lg:w-full max-lg:h-auto">Create your Astra profile in three steps. Your progress is saved each time you select Continue.</div>
        </div>

        <div className="flex w-auto justify-center items-center max-lg:w-full">
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}
