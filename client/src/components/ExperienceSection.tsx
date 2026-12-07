import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building, Award } from "lucide-react";
import { motion } from "framer-motion";

interface Experience {
  id: string;
  title: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  period: string;
  type: "Independent" | "Research" | "Startup" | "Ambassador" | "Intern";
  description: string[];
  achievements?: string[];
}

export default function ExperienceSection() {
  const experiences: Experience[] = [
    {
      id: "0",
      title: "Independent Robotics Researcher",
      organization: "Self-directed",
      location: "London, UK",
      period: "January 2026 – Present",
      type: "Independent",
      description: [
        "Phone-push world model: filmed 33 tabletop pushes, trained a dynamics model on 424 real transitions, and planned pushes for a simulated Franka Panda. 23 of 24 held-out targets reached within 5 mm (median 3.85 mm).",
        "Visibility-aware 3D change detection: reconstructed two phone videos of a room in one shared frame with VGGT. A free-space visibility check cut false alarms from 23 to 0 on an unchanged held-out room.",
        "ROS 2 trajectory navigation: spline smoothing, a trapezoidal velocity profile, Pure Pursuit and a LiDAR safety layer for a TurtleBot3. 0.4 cm mean cross-track error in kinematic simulation, 38 unit tests, Docker.",
        "Visual SLAM rover (in progress): built from raw components, with firmware and a ROS 2 bridge streaming timestamped wheel and IMU data. SLAM is next, built in simulation first.",
      ],
      achievements: [
        "Real data, honest baselines",
        "Held-out evaluation",
        "Reproducible code",
      ],
    },
    {
      id: "1",
      title: "Graduate Research Assistant",
      organization: "UCL HereEast",
      organizationUrl: "https://www.ucl.ac.uk/here-east/",
      location: "London, UK",
      period: "April 2025 – September 2025",
      type: "Research",
      description: [
        "Captured 3,618 frames (iPhone 15 Pro stills and 4K video) plus Livox Mid-360 LiDAR through ROS 2 rosbags, at three lighting levels (80, 240 and 470 lux).",
        "Wrote the fusion step that moves COLMAP camera poses into the LiDAR metric frame (ICP transform, SVD re-orthonormalisation), with 4.5 to 5.8 cm alignment RMS across all six capture conditions.",
        "Found that stills registered 95% of frames versus 77% for video, so used stills for geometry and video frames as extra training views.",
        "Trained 3D Gaussian Splatting on the corrected poses and showed that brighter light (470 lux) made results worse because of specular glare.",
      ],
      achievements: [
        "LiDAR and camera fusion",
        "3D Gaussian Splatting",
        "MSc thesis",
      ],
    },
    {
      id: "2",
      title: "Student Entrepreneur",
      organization: "AquaScout",
      location: "London, UK",
      period: "November 2024 – January 2026",
      type: "Startup",
      description: [
        "Co-founded AquaScout, a student venture building drone-based water quality testing, and led its technical side as CTO.",
        "Won UCL Xplore programme competition among 50+ teams with drone-based water quality testing proposal",
        "Completed 12-week Venture Builder programme, developing business model, market analysis, and go-to-market strategy",
        "Designed technical architecture for autonomous UAV water monitoring system with preliminary simulation validation",
      ],
      achievements: [
        "UCL Xplore Winner",
        "Venture Builder Graduate",
        "Technical Leadership",
      ],
    },
    {
      id: "3",
      title: "Student Ambassador",
      organization: "UCL Department of Computer Science",
      organizationUrl: "https://www.ucl.ac.uk/computer-science/",
      location: "London, UK",
      period: "December 2024 – September 2025",
      type: "Ambassador",
      description: [
        "Organized technical talks and networking sessions with visiting faculty and researchers.",
        "Coordinated logistics and student engagement for departmental academic events.",
      ],
      achievements: [
        "Faculty networking",
        "Event coordination",
        "Student engagement",
      ],
    },
    {
      id: "4",
      title: "Research Intern",
      organization: "National Institute of Technology Karnataka",
      location: "Remote",
      period: "Nov 2021 – Jan 2022",
      type: "Intern",
      description: [
        "Conducted data analysis on heart attack rates based on age and demographics across India, applying statistical methods to identify risk patterns.",
        "Developed predictive models for cardiovascular risk assessment, gaining hands-on experience in data preprocessing, feature engineering, and model selection.",
      ],
      achievements: [
        "Data Preprocessing & Feature Engineering",
        "Predictive Model Development",
        "Statistical Analysis",
      ],
    },
  ];

  return (
    <section id="experience" className="min-h-screen py-24 relative">
      {/* Background Ambience similar to Hero */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-medium mb-6">
            Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Professional and academic experience spanning research,
            entrepreneurship, and academic leadership.
          </p>
        </motion.div>

        <div className="relative border-l border-white/10 ml-0 md:ml-4 space-y-16">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-background" />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Header Info */}
                <div className="lg:col-span-1">
                  {experience.organizationUrl ? (
                    <a
                      href={experience.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl font-display font-medium mb-2 block hover:text-accent transition-colors"
                    >
                      {experience.organization}
                    </a>
                  ) : (
                    <h3 className="text-2xl font-display font-medium mb-2">
                      {experience.organization}
                    </h3>
                  )}
                  <div className="text-lg text-primary mb-4">
                    {experience.title}
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span>{experience.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{experience.location}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="mt-4 border-white/10">
                    {experience.type}
                  </Badge>
                </div>

                {/* Details */}
                <div className="lg:col-span-2">
                  <div className="bg-card/30 backdrop-blur-sm border border-white/5 rounded-xl p-6 md:p-8 hover:border-accent/30 transition-colors duration-300">
                    <ul className="space-y-4 mb-8">
                      {experience.description.map((desc, i) => (
                        <li
                          key={i}
                          className="flex items-start text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 mr-3 flex-shrink-0" />
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {experience.achievements && (
                      <div className="flex flex-wrap gap-2">
                        {experience.achievements.map((achievement) => (
                          <Badge
                            key={achievement}
                            variant="outline"
                            className="bg-accent/10 text-accent border-accent/20 hover:bg-accent/20 px-3 py-1 transition-colors"
                          >
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
