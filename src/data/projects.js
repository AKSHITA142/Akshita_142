import assetEnginePreview from "../assets/projects/image-1784286572909.png";

export const projects = [
  {
    status: "LIVE",
    title: "RelayChat",
    description:
      "A secure real-time chat application with OTP-based authentication, end-to-end AES-256-GCM encryption, WebRTC video/audio calls, and group messaging. Built for scalability with a focus on privacy and performance.",
    tags: ["React", "Node.js", "Socket.io", "WebRTC"],
    github: "https://github.com/AKSHITA142/RelayChat",
    liveUrl: "https://relay-chat-am.vercel.app/",
    image: "/images/relaychat-preview.png",
  },
  {
    status: "LIVE",
    title: "PlugCLI",
    description:
      "A lightweight, extensible CLI framework for Java with dynamic plugin loading, annotation-based commands, and middleware hooks for modular command management.",
    tags: ["Java", "Maven", "CLI Framework"],
    github: "https://github.com/AKSHITA142/plugCLI",
    docUrl: "https://plug-cli.vercel.app/",
    image: "/images/plugcli-preview.png",
  },
  {
    status: "LIVE",
    title: "AssetEngine",
    description:
      "A comprehensive solution that streamlines asset lifecycle management, resource allocation, reservation workflows, maintenance operations, and audit tracking across the organization.",
    tags: ["Asset Management", "Reservation Workflows", "Audit Tracking"],
    github: "https://github.com/MANANPATEL7310/Odoo-Hack-Gandhinagar",
    liveUrl: "https://assetflow-erp.vercel.app/",
    image: assetEnginePreview,
  }
];
