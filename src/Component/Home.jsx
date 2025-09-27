import React from "react";
import "./App.css"; // optional for custom css

function App() {
  return (
    <div className="app bg-dark text-white min-vh-100 d-flex flex-column">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-black px-4 mt-3 mb-5">
        <a className="navbar-brand fw-bold text-success fs-3" href="/">
          <i className="bi bi-gear-fill me-2"></i> SeedInov
        </a>
        <div className="ms-auto d-flex align-items-center">
          <a href="/" className="nav-link text-white me-5 fs-5">
            Blogs
          </a>
          <button className="btn custom-btn px-5 py-3">
            <span className="default-text">Let's Talk</span>
            <span className="hover-text">Let's Talk</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-center text-center my-5">
        <div className="container">
          <p className="text-success fw-bold mb-2">LET'S GET REAL</p>
          <h1 className="fw-bold display-5">
            Go From AI-Ready to <br />
            AI-Powered With <span className="text-success">SeedInov</span>
          </h1>
          <p
            className="mt-3 fs-5 text-light mx-auto"
            style={{ maxWidth: "800px" }}
          >
            Equip your business with technology that doesn’t just keep up—it leads the way.
            At SeedInov, we team up with you to envision, design, and develop complex AI solutions
            that respond intelligently to evolving market demands, setting you apart from conventional tech.
            Let' start your journey to a future where you are not just AI-ready; but AI-powered.
          </p>

          <button className="btn btn-success mt-4 px-4 py-2 rounded-pill">
            Checkout AI Readiness of your business <i className="bi bi-plus-lg"></i>
          </button>
        </div>
      </div>

      {/* Footer small green bars */}
      <div className="text-center mb-5">
        <span className="text-success fs-4">|||</span>
      </div>

      {/* Second Section */}
      <div className="second py-5">
        <h3 className="text-center mb-5">
          From Startups To Enterprises, Our Trusted Partners
        </h3>

        <div className="brands-section py-5 bg-black">
          <div className="container">
            <h2 className="text-center text-white mb-5">OUR TRUSTED BRANDS</h2>
            <div className="brand-slider d-flex align-items-center mb-5">
              <div className="slide-track">
                <div className="brand">
                  <p className="brand-name">TRIBIFY</p>
                </div>
                <div className="brand">
                  <p className="brand-name">MICROSOFT</p>
                </div>
                <div className="brand">
                  <p className="brand-name">AMAZON</p>
                </div>
                <div className="brand">
                  <p className="brand-name">APPLE</p>
                </div>
                <div className="brand">
                  <p className="brand-name">META</p>
                </div>
                <div className="brand">
                  <p className="brand-name">GOOGLE</p>
                </div>
                <div className="brand">
                  <p className="brand-name">MICROSOFT</p>
                </div>
              </div>
            </div>
            {/* Green Line at the end */}
            <div className="green-line mt-5"></div>
          </div>
        </div>
      </div>





      {/* AI Call-to-Action Section */}
      <div className="ai-section py-5  " style={{ color: "rgb(222, 228, 233);" }}>
        <div className="container ">
          {/* Main Heading */}
          <h3 className=" mb-2">
            Ready to tap into the power of AI? Start your Journey Today!
          </h3>

          {/* Two Side by Side Divs */}
          <div className="row g-4   justify-content-center">
            {/* Left Div */}
            <div className="col-md-6">
              <div className="p-4 rounded shadow text-dark h-100 d-flex flex-column justify-content-between">
                {/* Limited Time Offer */}
                <div className="text-end">
                  <span className="badge bg-white text-dark px-3 py-2 fw-bold">
                    Limited Time Offer
                  </span>
                </div>

                {/* Heading */}
                <h4 className="fw-bold  mt-3" style={{ color: "rgb(222, 228, 233);" }}>  AI Intro Workshop</h4>

                {/* Paragraph */}
                <p className="mt-3 text-secondary">
                  Attend a free of cost workshop with our elite Product & AI Team.
                  This workshop will help us grasp the stage and type of your business,
                  and provide you with AI relevant insights and strategies based on the
                  unique needs of your business.
                </p>

                {/* Button */}
                <div className="mt-4 text-end">
                  <button className="btn btn-success px-5 py-3 fw-bold fs-5">
                    Book a Free Workshop
                  </button>
                </div>
              </div>
            </div>


            {/* Right Div */}
            <div className="col-md-6">
              <div className="p-4 rounded shadow text-dark h-100 d-flex flex-column justify-content-between">
                {/* Limited Time Offer */}
                <div className="text-end">
                  <span className="badge bg-white text-dark px-3 py-2 fw-bold">
                    Limited Time Offer
                  </span>
                </div>

                {/* Heading */}
                <h4 className="fw-bold  mt-3" style={{ color: "rgb(222, 228, 233);" }}>  AI Intro Workshop</h4>

                {/* Paragraph */}
                <p className="mt-3 text-secondary">
                  Attend a free of cost workshop with our elite Product & AI Team.
                  This workshop will help us grasp the stage and type of your business,
                  and provide you with AI relevant insights and strategies based on the
                  unique needs of your business.
                </p>

                {/* Button */}
                <div className="mt-4 text-end">
                  <button className="btn btn-success px-5 py-3 fw-bold fs-5">
                    Book a Free Workshop
                  </button>
                </div>
              </div>
            </div>



          </div>
        </div>
      </div>



      {/* GPT Powered Projects Section */}
      <section className="py-5 bg-black text-center">
        <div className="container">
          {/* Title */}
          <h6 className="fw-bold text-white mb-3">
            <span className="text-success">GPT</span> POWERED PROJECTS
          </h6>

          {/* Subtitle */}
          <h3 className="text-secondary mb-4">
            Discover Powerful GPT-Powered Use Cases for Transforming Your Business
          </h3>

          {/* Description */}
          <p className="fs-5 text-light mx-auto" style={{ maxWidth: "900px" }}>
            <span className="text-success fw-bold">Empowering</span> Your Business with Adaptive
            Technology That Leads, Not Follows. Together, We Imagine, Design, and Build.
          </p>
        </div>
      </section>

      {/* AI Coaching Section */}
     <section className="py-5 bg-dark text-white">
  <div className="container mb-5">
    <div className="row align-items-center">
      {/* --- 1st Row --- */}
      <div className="col-md-7" data-aos="fade-right">
        <h3 className="fw-bold mb-3">
          AI Coaching for Aspiring Pilots <br />
          <span className="text-success">Ready to Level Up</span>
        </h3>
        <h6 className="text-secondary mb-2">
          Category: <span className="text-light">Education</span>
        </h6>
        <p className="text-light mt-3 fs-5">
          Voice-activated GPT assistant that delivers personalized drone training
          recommendations based on your experience level, local regulations, and career goals.
          From hobbyist to commercial pilot certification, get instant guidance that adapts
          to your learning journey.
        </p>
      </div>
      <div className="col-md-5 text-center" data-aos="fade-left">
        <img
          src="/DronePilot.webp"
          alt="AI Coaching for Pilots"
          className="img-fluid rounded shadow"
        />
      </div>
    </div>
  </div>

  <div className="container mb-5">
    <div className="row align-items-center">
      {/* --- 2nd Row --- */}
      <div className="col-md-5 text-center" data-aos="fade-left">
        <img
          src="/psyphon.webp"
          alt="Procurement Copilot"
          className="img-fluid rounded shadow"
        />
      </div>
      <div className="col-md-7" data-aos="fade-right">
        <h3 className="fw-bold mb-3">
          Procurement Copilot for Teams <br />
          <span className="text-success">Ready to Level Up</span>
        </h3>
        <h6 className="text-secondary mb-2">
          Category: <span className="text-light">Procurement</span>
        </h6>
        <p className="text-light mt-3 fs-5">
          Intelligent RFP analysis platform that reads complex procurement documents like an expert
          consultant. Automatically flags compliance risks, highlights critical clauses, extracts key
          requirements, and provides instant answers to specification questions – saving procurement
          teams hours of manual review.
        </p>
      </div>
    </div>
  </div>

  <div className="container">
    <div className="row align-items-center">
      {/* --- 3rd Row --- */}
      <div className="col-md-7" data-aos="fade-right">
        <h3 className="fw-bold mb-3">
          AI Slides for Educators Who Teach, <br />
          <span className="text-success">Not Just Present</span>
        </h3>
        <h6 className="text-secondary mb-2">
          Category: <span className="text-light">Education</span>
        </h6>
        <p className="text-light mt-3 fs-5">
          AI-powered presentation generator designed specifically for teachers and trainers. Input
          any topic and receive complete, classroom-ready slide decks with engaging visuals, speaker
          notes, interactive elements, and assessment questions – all aligned to educational
          standards and learning objectives.
        </p>
      </div>
      <div className="col-md-5 text-center" data-aos="fade-left">
        <img
          src="/bh.webp"
          alt="AI Slides for Educators"
          className="img-fluid rounded shadow"
        />
      </div>
    </div>
  </div>
</section>



<section className="py-20 bg-black text-center text-offwhite">
  <div className="container mx-auto px-6">
    {/* Heading */}
    <h2 className="text-sm md:text-base font-semibold tracking-widest mb-4 mt-6">
      <span className="text-green-400">OUR CORE SERVICES</span>
    </h2>

    {/* Subheading */}
    <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-relaxed">
      Explore the realm of AI-Driven Digital Solutions <br /> 
      and Transformation Services
    </h3>

    {/* Description */}
    <p className="text-base md:text-lg max-w-3xl mx-auto mb-12 leading-relaxed">
      <span className="text-green-400 font-semibold">Your business</span> needs technology that adapts and anticipates change, 
      not just reacts. We partner with you to imagine, design, build.
    </p>

    {/* Services */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Service 1 */}
      <div className="bg-gray-900 rounded-xl p-6 shadow hover:shadow-lg transition">
        <h4 className="text-green-400 font-bold mb-2">AI Consulting</h4>
        <p className="text-sm text-gray-300">
          Strategy-driven guidance for implementing AI in your business.
        </p>
      </div>

      {/* Service 2 */}
      <div className="bg-gray-900 rounded-xl p-6 shadow hover:shadow-lg transition">
        <h4 className="text-green-400 font-bold mb-2">Automation</h4>
        <p className="text-sm text-gray-300">
          Streamline processes with intelligent workflow automation.
        </p>
      </div>

      {/* Service 3 */}
      <div className="bg-gray-900 rounded-xl p-6 shadow hover:shadow-lg transition">
        <h4 className="text-green-400 font-bold mb-2">AI Chatbots</h4>
        <p className="text-sm text-gray-300">
          Smart conversational agents for support and sales.
        </p>
      </div>
    </div>

    {/* Second Row */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {/* Service 4 */}
      <div className="bg-gray-900 rounded-xl p-6 shadow hover:shadow-lg transition">
        <h4 className="text-green-400 font-bold mb-2">Data Analytics</h4>
        <p className="text-sm text-gray-300">
          Unlock insights from your data with AI-driven analysis.
        </p>
      </div>

      {/* Service 5 */}
      <div className="bg-gray-900 rounded-xl p-6 shadow hover:shadow-lg transition">
        <h4 className="text-green-400 font-bold mb-2">AI Integration</h4>
        <p className="text-sm text-gray-300">
          Seamless integration of AI tools into your workflows.
        </p>
      </div>
    </div>
  </div>
</section>




    </div>
  );
}

export default App;
