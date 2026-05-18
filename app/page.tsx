"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

const racers = ["Jariah", "Luke", "Jr.", "Christian"];

const stages = [
    {
        title: "Question 1",
        image: "/image5.png",
        text: "The two sides that were involved in the space race were the Soviet Union and the United States.",
    },
    {
        title: "Question 2",
        image: "/image4.png",
        text: "The US supported themselves and same with the USSR.",
    },
    {
        title: "Question 3",
        image: "/image9.jpg",
        text: "What started the space race was the USSR sent a satellite called Sputnik.",
    },
    {
        title: "Question 4",
        image: "/image8.jpg",
        text: "Space junk, debris, environment impact black carbon and aluminum that can damage the ozone layer and the climate.",
    },
    {
        title: "Question 5",
        image: "/image10.jpg",
        text: "It was connected to the Cold War by the United States trying to stop communism and to have better and more advanced knowledge than the Soviet Union.",
    },
    {
        title: "Question 6",
        image: "/image11.jpg",
        text: "The Space Race happened in 1955.",
    },
    {
        title: "Question 7",
        image: "/image7.jpg",
        text: "The stuff that was happening outside of the Space Race and the Cold War was the Hot Wars, Arms Race, and the development of hydrogen bombs.",
    },
    {
        title: "Question 8",
        image: "/image1.png",
        text: "The biggest milestones during the Space Race included the first woman in space, the first Mars flyby, and planetary flybys.",
    },
    {
        title: "Question 9",
        image: "/image2.png",
        text: "The United States is generally considered to have won the Space Race.",
    },
    {
        title: "Question 10",
        image: "/image11.png",
        text: "Space travel has given us scratch-resistant lenses, CAT scans, LED technology, ear thermometers, and portable computers.",
    },
    {
        title: "Question 11",
        image: "/image4.jpg",
        text: "The United States is in the lead and will win.",
    },
    {
        title: "Question 12",
        image: "",
        text:
            "The 10-day Artemis II mission will fly around the moon and is considered a test flight of NASA’s Exploration Ground System, SLS rocket, and Orion spacecraft. Artemis II isn’t the only mission heading to the Moon in 2026. In August, the China National Space Administration is expected to send its latest lander, Chang’e 7, to the lunar surface. It is bound for the lunar south pole, a region that has gained a lot of interest after signs of water ice were found there.",
    },
    {
        title: "Resources",
        image: "",
        text:
            "https://www.sciencefocus.com/wellbeing/\nhttps://airandspace.si.edu/stories/editorial\nhttps://www.britannica.com/story/timeline-of-the-space-race",
    },
];

export default function Home() {
    const [started, setStarted] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            const reverseProgress = maxScroll > 0 ? 1 - window.scrollY / maxScroll : 0;

            setProgress(Math.min(Math.max(reverseProgress, 0), 1));
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const hasReachedMoon = started && progress > 0.96;
    const isInSpace = started && progress > 0.5;

    const stageIndex = Math.min(
        Math.floor(progress * stages.length),
        stages.length - 1
    );

    const currentStage = stages[stageIndex];

    const startRace = () => {
        setStarted(true);

        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth",
        });
    };

    return (
        <main
            className={`${styles.page} ${started ? styles.started : ""} ${
                isInSpace ? styles.inSpace : ""
            } ${hasReachedMoon ? styles.finished : ""}`}
        >
            <div className={styles.skyOverlay} />

            <div className={styles.shootingStars}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <header className={styles.names}>
                {racers.map((name) => (
                    <span key={name}>{name}</span>
                ))}
            </header>

            <section className={styles.raceScene}>
                <Rocket side="left" label="USSR" started={started} winner={false} />

                <div className={styles.middle}>
                    {!started && <h1 className={styles.title}>The Space Race</h1>}

                    {started && !hasReachedMoon && (
                        <div
                            className={`${styles.infoCard} ${
                                stageIndex === 11 ? styles.infoCardSmall : ""
                            }`}
                        >
                            <h1>{currentStage.title}</h1>

                            {currentStage.image && (
                                <img
                                    src={currentStage.image}
                                    alt={currentStage.title}
                                    className={styles.cardImage}
                                />
                            )}

                            <p>{currentStage.text}</p>
                        </div>
                    )}

                    {!started && (
                        <button type="button" className={styles.btn} onClick={startRace}>
                            <strong className={styles.buttonText}>START RACE</strong>

                            <div className={styles.containerStars}>
                                <div className={styles.buttonStars}></div>
                            </div>

                            <div className={styles.glow}>
                                <div className={styles.circle}></div>
                                <div className={styles.circle}></div>
                            </div>
                        </button>
                    )}
                </div>

                <Rocket
                    side="right"
                    label="US"
                    started={started}
                    winner={hasReachedMoon}
                />
            </section>

            <section className={styles.clouds}>
                <div className={styles.cloudOne} />
                <div className={styles.cloudTwo} />
                <div className={styles.cloudThree} />
            </section>

            <section className={styles.scrollSpace}>
                <div className={styles.moonSection}>
                    <div className={styles.moon}>🌕</div>
                </div>
            </section>
        </main>
    );
}

function Rocket({
                    side,
                    label,
                    started,
                    winner,
                }: {
    side: "left" | "right";
    label: string;
    started: boolean;
    winner: boolean;
}) {
    return (
        <div className={`${styles.rocketWrap} ${styles[side]}`}>
            <div className={`${styles.rocket} ${winner ? styles.winnerRocket : ""}`}>
                {winner && <div className={styles.winnerBadge}>🏆</div>}

                <div className={styles.rocketTip} />

                <div className={styles.rocketBody}>
                    <div className={styles.window} />
                    <div className={styles.rocketLabel}>{label}</div>
                </div>

                <div className={styles.finLeft} />
                <div className={styles.finRight} />
                <div className={styles.engine} />

                <div className={`${styles.fire} ${started ? styles.fireOn : ""}`} />
            </div>
        </div>
    );
}