import Link from "next/link";
import Button from "../ui/button/Button";
function SuccessMessage() {
  return (
    <div className="flex pb-4 relative font-lexend text-center">
      <div className="flex flex-col w-[500px] max-w-full space-y-8 px-5  py-10 h-auto bg-white items-center ">
        <div>
          {" "}
          Your MeStyle account is ready! 🎉 Log in to pick your style
          preferences and start getting looks curated for your vibe. Your style
          journey starts now! 🌟
        </div>

        <Link href="/?view=signin" className="w-full max-w-xs">
          <Button variant="primary" className="w-full">
            Log in to continue
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default SuccessMessage;
