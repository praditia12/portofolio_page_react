const About = () => {
    return (
        <section id="About" className="py-12 md:py-24">
            <div className="flex flex-col px-4 md:px-12 lg:px-32">
                <h2 className="font-extrabold text-navy text-5xl md:text-6xl lg:text-7xl leading-snug">about.</h2>

                <div className="text-navy text-base md:text-lg lg:text-xl leading-relaxed mt-6 md:mt-8">
                    I have a background in Information Technology and a strong interest in frontend development for both
                    web and mobile platforms. With an educational foundation in technology and experience in small to
                    high-scale projects, both personal and team-based. I enjoy the challenge of turning designs into
                    functional and responsive code, while ensuring that users feel comfortable and at ease when using
                    the websites or applications I create.
                </div>

                {/* PT Protonema */}
                <div className="mt-12 md:mt-16 md:ml-20 relative">
                    <div className="absolute right-1 md:-left-16 top-1 text-xl md:text-2xl">💼</div>
                    <div className="font-semibold text-navy text-lg md:text-2xl leading-10">2022 - 2025</div>
                    <div className="font-normal text-navy text-base md:text-lg lg:text-xl leading-relaxed mt-2 md:mt-4">
                        <div className="font-semibold">Operational Staff - PT Protonema</div>
                        <div className="mt-2">
                            Throughout nearly three years of my career at PT Protonema, I progressed through various strategic roles that provided comprehensive experience within the company's technology ecosystem. Starting as a System Administrator, I managed the company's IT infrastructure, ensured system stability, and handled various operational technical challenges. I then transitioned to a Frontend Developer role, where I developed user-friendly and responsive user interfaces, collaborating with cross-functional teams to create optimal digital experiences. In the final phase, I took on the responsibility as IT Application Support within the Operational division, handling technical support for production applications and ensuring enterprise service continuity. This career journey has equipped me with a holistic understanding of the information technology lifecycle, from basic infrastructure to application implementation in dynamic business environments.
                        </div>
                    </div>
                </div>

                {/* Universitas Cakrawala */}
                <div className="mt-12 md:mt-16 md:ml-20 relative">
                    <div className="absolute right-1 md:-left-16 top-1 text-xl md:text-2xl">🎓</div>
                    <div className="font-semibold text-navy text-lg md:text-2xl leading-10">2023 - Present</div>
                    <div className="font-normal text-navy text-base md:text-lg lg:text-xl leading-relaxed mt-2 md:mt-4">
                        <div className="font-semibold">Computer Science - Cakrawala University</div>
                        <div className="mt-2">
                            As a Computer Science student at Cakrawala University, I am not only learning the technical aspects of application development, but also gaining in-depth knowledge in computer networking, UI/UX design, information security, algorithms, and various other disciplines that build a comprehensive understanding of modern digital technology. The combination of academic learning and practical experience from the professional world creates a strong synergy, enabling me to understand not only technical implementation, but also the theoretical foundations that underlie the development of complex information technology systems.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
