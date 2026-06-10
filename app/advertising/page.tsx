import React from "react";
import Link from "next/link";

const page = () => {
    return (
        <>
            <div className={"min-h-screen py-6 p-3"}>
                <section>
                    <h4 className={"text-center font-extrabold text-4xl"}>ADVERTISING</h4>
                    <p className={"text-center text-lg mx-auto align-middle my-6 max-w-5xl"}>
                        Supercharge Your Advertising Campaigns with Our Program! Gain access to our
                        high-traffic sites and experience an exceptional Click-Through Rate (CTR)
                        surge. Choose from a variety of ad formats to engage your audience
                        effectively – banners, pop-ups, and more. Join us to amplify brand exposure,
                        connect with your target demographic, and achieve remarkable results.
                        Maximize the power of high CTR and diverse advertising options now!
                    </p>
                </section>

                {/*box*/}
                <div
                    className={
                        "max-w-5xl mx-auto bg-purple-darker mt-12 p-10 rounded-md relative overflow-hidden"
                    }
                >
                    {/* Dots Background Pattern */}
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                            backgroundSize: "20px 20px",
                        }}
                    ></div>

                    <div className="relative z-10">
                        <h4 className={"text-center font-extrabold uppercase text-4xl"}>
                            Buy ad spots for exclusive
                        </h4>
                        <div className={"flex flex-wrap items-center gap-4  justify-center my-4"}>
                            <Link
                                href={"mailto:mugambijames96@gmail.com"}
                                className={
                                    "flex items-center p-3 rounded-lg gap-2 bg-primary text-white "
                                }
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className={"size-7"}
                                >
                                    <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                                    <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                                </svg>

                                <span className={"text-md"}>manager@magmaclicks.com</span>
                            </Link>

                            <Link
                                href={"https://t.me/+254701694004"}
                                className={
                                    "flex items-center p-3 rounded-lg gap-2 bg-primary text-white "
                                }
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="size-7"
                                >
                                    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                                </svg>

                                <span className={"text-md"}>MilesJamesMagma</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default page;
