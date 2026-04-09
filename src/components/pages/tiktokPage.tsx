import Projects from "../Sections/Projects/Projects";




export default function TikTokPage() {
  return (
    <Projects
      title="Case Study 1"
      subtitle="Content Strategy"
      industry="Entertainment & Media"
      platform="TikTok"
      headline="How I increased engagement by 120% for the 24housemedia blog brand"
      goal="The goal was to increase visibility and engagement..."
      execution={[
        "Rewrote headlines and captions",
        "Converted blog content into reels",
        "Highlighted key insights",
        "Posted at peak times",
      ]}
    />
  );
}