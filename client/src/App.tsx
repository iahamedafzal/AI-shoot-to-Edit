
import { useState } from "react";
import { motion } from "framer-motion";
import homepageOriginal from "./assets/homepage/homepage-original.webp";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Sun,
  Moon,
  Menu,
  X,
  Coffee,
  ShoppingBag,
  Heart,
  Camera,
  GraduationCap,
  Sparkles,
  Video,
  Clapperboard,
  WandSparkles,
  CheckCircle2,
} from "lucide-react";
import "./App.css";
import { videoGuides } from "./data/videoGuides";
const categories = [
  {
    title: "Food & Beverage",
    description: "Make people crave what you create.",
    icon: Coffee,
    tag: "CAFÉS · RESTAURANTS · FOOD",
  },
  {
    title: "Fashion & Clothing",
    description: "Give your collection its own identity.",
    icon: ShoppingBag,
    tag: "FASHION · BOUTIQUES · BRANDS",
  },
  {
    title: "Weddings & Events",
    description: "Turn special moments into stories.",
    icon: Heart,
    tag: "WEDDINGS · CELEBRATIONS",
  },
  {
    title: "Personal Creators",
    description: "Create content that feels like you.",
    icon: Camera,
    tag: "VLOGS · LIFESTYLE · TRAVEL",
  },
  {
    title: "Education & Business",
    description: "Make ideas easier to understand.",
    icon: GraduationCap,
    tag: "TUTORIALS · PROFESSIONAL",
  },
  {
    title: "Entertainment",
    description: "Bring your creative vision to life.",
    icon: Clapperboard,
    tag: "MUSIC · DANCE · SHORT FILMS",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover your direction",
    description:
      "Choose your industry, explore creative references and decide how your video should look.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Plan and record",
    description:
      "Get a practical shot list and recording guidance before you start filming.",
    icon: Camera,
  },
  {
    number: "03",
    title: "Edit with AI assistance",
    description:
      "Upload your footage, share a reference and describe the result you want.",
    icon: WandSparkles,
  },
  {
    number: "04",
    title: "Preview and export",
    description:
      "Review your edited video, make changes and prepare your final creation.",
    icon: Video,
  },
];

const categoryDetails: Record<
  string,
  { heading: string; description: string; ideas: string[] }
> = {
  "Food & Beverage": {
    heading: "Make your food impossible to ignore.",
    description:
      "Create professional promotional videos for cafés, restaurants and food brands.",
    ideas: [
      "Coffee shop promotional video",
      "Restaurant food showcase",
      "Product and menu promotion",
      "Behind-the-scenes kitchen video",
    ],
  },
  "Fashion & Clothing": {
    heading: "Give your collection the spotlight.",
    description:
      "Create stylish product showcases, fashion reels and clothing promotions.",
    ideas: [
      "New collection launch",
      "Clothing product showcase",
      "Fashion model reel",
      "Boutique promotional video",
    ],
  },
  "Weddings & Events": {
    heading: "Turn special moments into stories.",
    description:
      "Plan beautiful videos for weddings, engagements and celebrations.",
    ideas: [
      "Pre-wedding film",
      "Wedding highlights",
      "Engagement video",
      "Birthday celebration film",
    ],
  },
  "Personal Creators": {
    heading: "Create content that feels like you.",
    description:
      "Plan engaging videos for personal brands, creators and everyday stories.",
    ideas: [
      "Travel vlog",
      "Lifestyle reel",
      "Fitness video",
      "Personal brand introduction",
    ],
  },
  "Education & Business": {
    heading: "Make your ideas easier to understand.",
    description:
      "Create clear and professional videos for learning and business.",
    ideas: [
      "Educational tutorial",
      "Technology explainer",
      "Business introduction",
      "Course promotion",
    ],
  },
  Entertainment: {
    heading: "Bring your creative vision to life.",
    description:
      "Explore creative formats for entertainment and storytelling.",
    ideas: [
      "Short film",
      "Dance video",
      "Comedy sketch",
      "Music video",
    ],
  },
};
const fashionIdeaImages: Record<string, string> = {
  "New collection launch":
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900",
  "Clothing product showcase":
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900",
  "Fashion model reel":
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
  "Boutique promotional video":
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
};
function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
const [selectedIdea, setSelectedIdea] = useState("");
const [uploadStep, setUploadStep] = useState(false);
const [originalVideo, setOriginalVideo] = useState<File | null>(null);
const [referenceVideo, setReferenceVideo] = useState<File | null>(null);
const [processing, setProcessing] = useState(false);
const [editResult, setEditResult] = useState<any>(null);
const [uploadError, setUploadError] = useState("");


const handleVideoUpload = async () => {
  if (!originalVideo || !referenceVideo) {
    setUploadError("Please select both videos.");
    return;
  }

  setProcessing(true);
  setUploadError("");
  setEditResult(null);

  try {
    const formData = new FormData();

    formData.append("originalVideo", originalVideo);
    formData.append("referenceVideo", referenceVideo);

    const response = await fetch("http://localhost:5000/api/edit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Video processing failed.");
    }

    setEditResult(data);
  } catch (error) {
    setUploadError(
      error instanceof Error ? error.message : "Something went wrong."
    );
  } finally {
    setProcessing(false);
  }
};

  const startCreating = () => {
    document
      .getElementById("categories")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  if (uploadStep) {
    return (
      <main className={dark ? "app dark" : "app light"}>
        <nav className="navbar">
          <a href="#" className="brand" onClick={(e) => {
            e.preventDefault();
            setUploadStep(false);
          }}>
            <span className="brand-symbol">S</span>
            <span>SHOOT<span className="brand-light">TOEDIT</span></span>
          </a>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={() => setDark(!dark)}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="nav-cta" onClick={() => setUploadStep(false)}>
              Back to Planner <ArrowRight size={16} />
            </button>
          </div>
        </nav>

        <section className="category-page section-padding">
          <div className="section-label">AI EDITING WORKSPACE</div>
          <h1>Bring your footage.</h1>
          <p>Upload your original video and a reference video to begin.</p>

<div className="upload-card-grid">
  <label className="upload-card">
    <input
      type="file"
      accept="video/mp4,video/quicktime,video/webm"
      onChange={(e) =>
        setOriginalVideo(e.target.files?.[0] || null)
      }
    />
    <div className="upload-icon">
      <Video size={25} />
    </div>
    <h3>Original Video</h3>
    <p>Your recorded footage that you want to edit.</p>
    <span className="upload-action">
      {originalVideo ? "Video selected ✓" : "Choose your video"}
    </span>
    {originalVideo && (
  <div className="selected-video">
    <video
      src={URL.createObjectURL(originalVideo)}
      controls
      muted
      className="upload-preview"
    />
    <small>{originalVideo.name}</small>
  </div>
)}
  </label>

  <label className="upload-card">
    <input
      type="file"
      accept="video/mp4,video/quicktime,video/webm"
      onChange={(e) =>
        setReferenceVideo(e.target.files?.[0] || null)
      }
    />
    <div className="upload-icon">
      <Clapperboard size={25} />
    </div>
    <h3>Reference Video</h3>
    <p>A sample video showing the editing style you want.</p>
    <span className="upload-action">
      {referenceVideo ? "Video selected ✓" : "Choose reference"}
    </span>
   {referenceVideo && (
  <div className="selected-video">
    <video
      src={URL.createObjectURL(referenceVideo)}
      controls
      muted
      className="upload-preview"
    />
    <small>{referenceVideo.name}</small>
  </div>
)}
  </label>
</div>

          
<button
  className="primary-button"
  disabled={!originalVideo || !referenceVideo || processing}
  onClick={handleVideoUpload}
>
  {processing ? "Processing Video..." : "Continue to Editing"}
  <ArrowRight size={18} />
</button>

{uploadError && (
  <p className="upload-error">{uploadError}</p>
)}

{processing && (
  <p className="processing-message">
    Your video is being processed. Please wait...
  </p>
)}

{editResult && (
  <div className="category-card">
    <h2>Your processed video is ready!</h2>
    <video controls src={editResult.outputUrl} />
    <a href={editResult.outputUrl} download="shoot-to-edit-video.mp4">
      Download Edited Video
    </a>
  </div>
)}

</section>
      </main>
    );
  }
  if (selectedIdea) {
    const shots = videoGuides[selectedCategory]?.[selectedIdea] ?? [];

    return (
  
      <main className={dark ? "app dark" : "app light"}>
        <nav className="navbar">
          <a href="#" className="brand" onClick={(e) => {
            e.preventDefault();
            setSelectedIdea("");
          }}>
            <span className="brand-symbol">S</span>
            <span>SHOOT<span className="brand-light">TOEDIT</span></span>
          </a>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={() => setDark(!dark)}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="nav-cta" onClick={() => setSelectedIdea("")}>
              Back to Ideas <ArrowRight size={16} />
            </button>
          </div>
        </nav>

        <section className="category-page section-padding">
          <div className="section-label">YOUR VIDEO PLANNER</div>
          <h1>{selectedIdea}</h1>
          <p>Follow this recording checklist to prepare your video.</p>

          <h2>Your recording checklist</h2>
{shots.map((shot, index) => (
  <motion.div
    className="visual-shot-card"
    key={shot.title}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.08 }}
  >
    <div className="visual-shot-image">
      <img src={shot.image} alt={shot.title} />
      <span className="visual-shot-number">
        0{index + 1}
      </span>
    </div>

    <div className="visual-shot-content">
      <h3>{shot.title}</h3>
      <p>{shot.description}</p>
      <small>Beginner tip: {shot.tip}</small>
      <label className="shot-complete">
        <input type="checkbox" />
        Mark as completed
      </label>
    </div>
  </motion.div>
))}
{selectedCategory === "Fashion & Clothing" && (
  <div className="shoot-demo">
    <div className="section-label">BEGINNER'S SHOOTING GUIDE</div>
    <h2>Learn by watching.</h2>
    <p>
      Not sure how to record your clothing video?
      Watch a beginner-friendly demonstration before filming.
    </p>

    <a
      href="https://www.youtube.com/results?search_query=how+to+shoot+clothing+product+videos+with+phone+for+beginners"
      target="_blank"
      rel="noreferrer"
      className="demo-button"
    >
      <Play size={18} />
      Watch shooting demonstration
      <ArrowUpRight size={17} />
    </a>
  </div>
)}
          <button
            className="primary-button"
            onClick={() => setUploadStep(true)}
          >
            Continue to Video Upload <ArrowRight size={18} />
          </button>
        </section>
      </main>
    );
  }

  if (selectedCategory) {
    const details = categoryDetails[selectedCategory];

    return (
      <main className={dark ? "app dark" : "app light"}>
        <nav className="navbar">
          <a href="#" className="brand" onClick={(e) => {
            e.preventDefault();
            setSelectedCategory("");
          }}>
            <span className="brand-symbol">S</span>
            <span>SHOOT<span className="brand-light">TOEDIT</span></span>
          </a>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={() => setDark(!dark)}
              aria-label="Toggle colour theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="nav-cta"
              onClick={() => setSelectedCategory("")}
            >
              Back to Home <ArrowRight size={16} />
            </button>
          </div>
        </nav>

        <section className="category-page section-padding">
          <div className="section-label">YOUR CREATIVE SPACE</div>
          <h1>{selectedCategory}</h1>
          <h2>{details.heading}</h2>
          <p>{details.description}</p>

          <h3>What would you like to create?</h3>

          <div className="category-grid">
            {details.ideas.map((idea, index) => (
              <motion.button
                className="category-card"
                key={idea}
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
               onClick={() => setSelectedIdea(idea)}
              >


                <div className="category-top">
                  <div className="category-icon">
                    <Video size={22} />
                  </div>
                  <ArrowUpRight size={19} />
                </div>
                <div className="category-info">
                  <h3>{idea}</h3>
                  <p>Explore this video creation idea.</p>
                </div>
              </motion.button>
            ))}
          </div>

          <button
            className="primary-button"
            onClick={() => alert("Video planner is coming next.")}
          >
            Start Creating <ArrowRight size={18} />
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className={dark ? "app dark" : "app light"}>
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-symbol">S</span>
          <span>SHOOT<span className="brand-light">TOEDIT</span></span>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle colour theme"
            title="Switch theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button className="nav-cta" onClick={startCreating}>
            Start creating <ArrowUpRight size={16} />
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>


<section className="hero hero-main" id="home">
  <img
    className="hero-photo"
    src={homepageOriginal}
    alt="SHOOT TO EDIT creative video editing studio"
  />

  <div className="hero-photo-overlay" />

  <div className="hero-content">
    <motion.span
      className="hero-eyebrow"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      YOUR CREATIVE JOURNEY STARTS HERE
    </motion.span>

    <motion.h1
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      From your vision.
      <br />
      <span>To the final frame.</span>
    </motion.h1>

    <motion.p
      className="hero-description"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      Plan your shots, capture your story and create
      professional videos with an AI-assisted editing
      experience designed for every creator.
    </motion.p>

    <motion.div
      className="hero-buttons"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.35 }}
    >
      <button className="primary-button" onClick={startCreating}>
        Start your project <ArrowRight size={18} />
      </button>

      <button
        className="secondary-button"
        onClick={() =>
          document.getElementById("how-it-works")?.scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        <span className="play-circle">
          <Play size={14} />
        </span>
        Discover how it works
      </button>
    </motion.div>

    <div className="hero-note">
      <span>✓ Beginner friendly</span>
      <span>✓ Guided workflow</span>
      <span>✓ Your creative control</span>
    </div>
  </div>

  <div className="hero-live-label">
    <span className="live-dot" />
    YOUR CREATIVE STUDIO
  </div>
</section>



      <section className="intro-strip" id="about">
        <p>ONE WORKSPACE. YOUR ENTIRE CREATIVE PROCESS.</p>
        <span>IDEA <i>→</i> PLAN <i>→</i> RECORD <i>→</i> EDIT <i>→</i> CREATE</span>
      </section>

      <section className="categories-section section-padding" id="categories">
        <div className="section-heading">
          <div>
            <div className="section-label">FIND YOUR CREATIVE SPACE</div>
            <h2>What are you <span>creating?</span></h2>
            <p>Every project has a different story. Start with the one you want to tell.</p>
          </div>
          <span className="section-count">06 CREATIVE CATEGORIES</span>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                className={`category-card ${
                  selectedCategory === category.title ? "category-selected" : ""
                }`}
                key={category.title}
                onClick={() => setSelectedCategory(category.title)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
               whileHover={{ y: -5 }}
>
                

                <div className="category-top">
                  <div className="category-icon"><Icon size={22} /></div>
                  <ArrowUpRight size={19} className="category-arrow" />
                </div>
                <div className="category-info">
                  <span>{category.tag}</span>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {selectedCategory && (
          <div className="selection-message">
            <span>Selected: <strong>{selectedCategory}</strong></span>
            <button onClick={() => setSelectedCategory("")}>Clear selection <X size={14} /></button>
          </div>
        )}
      </section>

      <section className="process-section section-padding" id="process">
        <div className="process-intro">
          <div className="section-label">A BETTER WAY TO CREATE</div>
          <h2>Not just editing.<br /><span>A complete journey.</span></h2>
          <p>
            You don't need to know everything about video production.
            We'll guide you through each stage, from your first idea
            to the finished video.
          </p>
          <button className="text-link" onClick={startCreating}>
            Begin your journey <ArrowRight size={17} />
          </button>
        </div>

        <div className="steps-list">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div className="step-item" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon"><Icon size={21} /></div>
                <div className="step-copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <ArrowUpRight className="step-arrow" size={19} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-content">
          <div className="section-label">YOUR STORY. YOUR STYLE.</div>
          <h2>Ready to make<br />something <span>remarkable?</span></h2>
          <p>Your next creation starts with one idea.</p>
          <button className="primary-button" onClick={startCreating}>
            Create your first project <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-symbol">S</span>
          <span>SHOOT<span className="brand-light">TOEDIT</span></span>
        </a>
        <p>Make every frame mean something.</p>
        <span>© 2026 SHOOT TO EDIT. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}

export default App;
