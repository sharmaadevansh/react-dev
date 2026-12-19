import heroImage from "./assets/hero.png";
import Card from "./Components/Card";

const app = () => {
  return (
    <div className = "parent">
      <Card
        image={heroImage}
        name="Devansh Sharma"
        role="Frontend Developer"
      />
      <Card
        image={heroImage}
        name="John Doe"
        role="Backend Developer"
      />
      <Card
        image={heroImage}
        name="Jane Smith"
        role="Full Stack Developer"
      />
      
    </div>
  );
};

export default app;