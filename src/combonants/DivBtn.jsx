import Button from "./Button";

export default function DivBtn() {
  const buttons = [
    {
      id: 1,
      title: "Play",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      icon: "▶️",
    },
    {
      id: 2,
      title: "Pause",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      icon: "⏸️",
    },
    {
      id: 3,
      title: "Download",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      icon: "⬇️",
    },
    {
      id: 4,
      title: "Share",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      icon: "🔗",
    },
    {
      id: 5,
      title: "Settings",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      icon: "⚙️",
    },
  ];

  return (
    <div className="divBtn">
      {buttons.map(({ id, title, image, icon }) => (
        <Button key={id} header={title}>
          <img
            style={{ width: "75px", height: "50px" }}
            src={image}
            alt="react logo"
          />
          <p>{icon}</p>
        </Button>
      ))}
    </div>
  );
}
