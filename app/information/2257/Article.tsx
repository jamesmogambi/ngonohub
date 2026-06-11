import Link from "next/link";
import React from "react";

const Article = () => {
    return (
        <article className="  text-white/80 mt-10 mb-14">
            <section>
                <h4 className="text-xl text-white mb-4 font-medium">18 USC 2257 Statement</h4>

                <p>
                    All models, actors, actresses and other persons that appear in any visual
                    depiction of actual sexually explicit conduct appearing or otherwise contained
                    in this Website were over the age of eighteen years at the time of the creation
                    of such depictions.
                </p>

                <p className="mt-2">
                    All other visual depictions displayed on this Website are exempt from the
                    provision of 18 USC 2257 Statement and 28 C.F.R. 75 because said visual
                    depictions do not consist of depictions of conduct as specifically listed in 18
                    USC 2257 Statement (2) (A) through (D), but are merely depictions of
                    non-sexually explicit nudity, or are depictions of simulated sexual conduct, or
                    are otherwise exempt because the visual depictions were created prior to July 3,
                    1995.
                </p>

                <p className="mt-2">
                    With respect to all visual depictions displayed on this website, whether of
                    actual sexually explicit conduct, simulated sexual content or otherwise, all
                    persons in said visual depictions were at least 18 years of age when said visual
                    depictions were created.
                </p>

                <p className="mt-2">
                    The owners and operators of this Website are not the primary producer (as that
                    term is defined in 18 USC 2257 Statement) of any of the visual content contained
                    in the Website.
                </p>

                <p className="mt-5">
                    Please, use <span className="text-primary mt-2">Contact Form</span> to report
                    abuse about inappropriate content.
                </p>
            </section>
        </article>
    );
};

export default Article;
