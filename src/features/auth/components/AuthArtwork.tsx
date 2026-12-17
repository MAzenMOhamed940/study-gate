import Image from "next/image";

type AuthArtworkProps = {
  className?: string;
};

export default function AuthArtwork({ className = "" }: AuthArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 [mask-image:url('/images/login/artwork-fade.svg')] mask-no-repeat mask-size-[100%_100%]">
        <div className="absolute inset-0 mask-[url('/images/login/student-art-mask.svg')] mask-no-repeat mask-size-[100%_100%]">
          <Image
            src="/images/signup-illustration.png"
            alt=""
            fill
            priority
            className="absolute object-cover transition-[filter] dark:brightness-75 dark:saturate-75"
          />
        </div>
      </div>
    </div>
  );
}
