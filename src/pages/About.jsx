import './About.css'

function About() {
    return (
        <div className="about">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <div className="about-hero-content animate-fade-in">
                        <h1 className="about-title">About STEM Beyond Capitals</h1>
                        <p className="about-subtitle">
                            Breaking barriers and expanding opportunities in STEM education for students everywhere
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <div className="about-card">
                            <div className="card-icon">🎯</div>
                            <h2>Our Mission</h2>
                            <p>
                                To democratize access to quality STEM education and olympiad opportunities,
                                ensuring that every student, regardless of their geographic location or background,
                                has the resources and support needed to pursue excellence in science, technology,
                                engineering, and mathematics.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="card-icon">🔭</div>
                            <h2>Our Vision</h2>
                            <p>
                                A world where talent and passion for STEM are the only prerequisites for success,
                                where students from all regions have equal opportunities to compete, learn, and
                                innovate at the highest levels of academic excellence.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="card-icon">💡</div>
                            <h2>Our Values</h2>
                            <p>
                                We believe in accessibility, excellence, community, and innovation. We're committed
                                to providing free, high-quality resources and fostering a supportive environment
                                where students can learn from each other and grow together.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="section what-we-do-section">
                <div className="container">
                    <h2 className="section-title text-center">What We Do</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">📚</div>
                            <h3>Educational Resources</h3>
                            <p>
                                Curated articles, tutorials, and study materials covering various STEM topics
                                to help students prepare for olympiads and deepen their understanding.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Olympiad Information</h3>
                            <p>
                                Comprehensive database of STEM olympiads, including registration deadlines,
                                preparation tips, and success stories from past participants.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🤝</div>
                            <h3>Community Building</h3>
                            <p>
                                Connect with like-minded students, share experiences, and collaborate on
                                projects to create a supportive STEM learning community.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🎓</div>
                            <h3>Mentorship</h3>
                            <p>
                                Access guidance from experienced olympiad participants and STEM professionals
                                who understand the challenges and opportunities in competitive academics.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="section our-story-section">
                <div className="container">
                    <div className="story-content">
                        <h2 className="section-title">Our Story</h2>
                        <div className="story-text">
                            <p>
                                STEM Beyond Capitals was born from a simple observation: talented students in
                                smaller cities and regions often lack access to the same resources and opportunities
                                as those in major metropolitan areas. This disparity creates an uneven playing field
                                in competitive academics, particularly in olympiad competitions.
                            </p>
                            <p>
                                We started this platform to bridge that gap. By centralizing information about
                                olympiads, providing quality educational content, and building a supportive community,
                                we're working to ensure that every student with a passion for STEM has the tools they
                                need to succeed.
                            </p>
                            <p>
                                Today, we're proud to serve hundreds of students from diverse backgrounds, helping
                                them discover opportunities, prepare for competitions, and connect with peers who
                                share their passion for learning and innovation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="section impact-section">
                <div className="container">
                    <h2 className="section-title text-center">Our Impact</h2>
                    <div className="impact-grid">
                        <div className="impact-card">
                            <div className="impact-number">500+</div>
                            <div className="impact-label">Students Reached</div>
                            <p className="impact-description">
                                Across multiple countries and regions
                            </p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">50+</div>
                            <div className="impact-label">Olympiads Featured</div>
                            <p className="impact-description">
                                Covering Math, Science, and Technology
                            </p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">100+</div>
                            <div className="impact-label">Articles Published</div>
                            <p className="impact-description">
                                Free educational resources for all
                            </p>
                        </div>
                        <div className="impact-card">
                            <div className="impact-number">95%</div>
                            <div className="impact-label">Satisfaction Rate</div>
                            <p className="impact-description">
                                From our community members
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
