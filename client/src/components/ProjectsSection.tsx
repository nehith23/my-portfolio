import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Github,
  Brain,
  Camera,
  Cpu,
  Zap,
  ArrowRight,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDetailModal from "./ProjectDetailModal";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: "Computer Vision" | "Robotics" | "AI/ML";
  icon: any;
  highlights: string[];
  fullDescription?: string;
  challenges?: string[];
  outcomes?: string[];
  githubUrl?: string;
  demoUrl?: string;
  blogUrl?: string;
}

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      id: "1",
      title: "Visual SLAM Rover",
      description:
        "A two-wheeled rover built from raw components to map and navigate a room without LiDAR, using wheel and gyro odometry with RTAB-Map on learned monocular depth.",
      fullDescription:
        "An end-to-end robotics build: a custom 3D printed chassis, ESP32 firmware and a ROS 2 stack on a laptop. The ESP32 streams timestamped encoder (50 Hz) and IMU (200 Hz) data over one serial link to a ROS 2 bridge node. I dropped the original monocular visual-inertial SLAM plan after working through its scale and initialisation problems on a slow ground robot. The new plan fuses wheel odometry and gyro in an EKF and uses RTAB-Map with learned monocular depth for mapping, built in Gazebo first, then on the hardware with Nav2.",
      technologies: [
        "ROS 2",
        "ESP32",
        "C++",
        "Python",
        "RTAB-Map",
        "EKF",
        "Gazebo",
        "3D Printing",
      ],
      category: "Robotics",
      icon: Camera,
      highlights: [
        "Encoder and IMU streaming at 50 and 200 Hz with zero checksum errors",
        "Camera calibrated to 0.61 px reprojection error",
        "Custom two-tier 3D printed chassis",
        "Simulation first: Gazebo publishes the same topics as the real hardware",
      ],
      challenges: [
        "Message stamps were arrival time, not read time; the bridge now stamps at read time",
        "An ESP32 reset made micros() jump backwards and looked like a 71 minute time step; the bridge now detects resets",
        "The first chassis print failed (misaligned holes, loose motors); revision 1 is in progress",
      ],
      outcomes: [
        "Wiring, sensor validation and camera calibration complete",
        "ROS 2 sensor bridge running on the hardware",
        "SLAM stack chosen; simulation stages are next",
      ],
      githubUrl: "https://github.com/nehith23/SLAM-rover",
      blogUrl: "/blog/chassis-i-researched-picked-and-didnt-print",
    },
    {
      id: "2",
      title: "Phone-Push World Model",
      description:
        "Trained a dynamics model on tabletop pushes I filmed with my phone, then used it to plan pushes for a simulated Franka Panda in PyBullet.",
      fullDescription:
        "I filmed 33 pushes of a box across a desk and extracted 543 state, push and next-state transitions with colour-marker tracking. A 1,571-parameter MLP trained on 424 real transitions, with no simulator data, predicts where the box will go for each candidate push. The planner picks the push predicted to land closest to the goal, the Panda executes it through contact physics, and the loop repeats. A hand-coded geometric controller was evaluated under the same protocol as a baseline.",
      technologies: [
        "PyTorch",
        "PyBullet",
        "OpenCV",
        "Model-Based Control",
        "Python",
      ],
      category: "AI/ML",
      icon: Brain,
      highlights: [
        "23 of 24 held-out targets within 5 mm (median error 3.85 mm)",
        "Trained only on real recordings, no simulator data",
        "21 tests and hashed artifacts; identical results on Windows and Linux",
      ],
      challenges: [
        "Rejecting inconsistent tracking frames instead of interpolating them",
        "Keeping every push within a single data split",
        "Uneven data coverage across push directions",
      ],
      outcomes: [
        "Adding 8 pilot pushes lifted development success from 8/12 to 12/12",
        "The geometric baseline reached 24/24; the write-up analyses why learning did not help on this task",
        "The one failure is reported and analysed, not hidden",
      ],
      githubUrl: "https://github.com/nehith23/phone-push-world-model",
    },
    {
      id: "3",
      title: "Visibility-Aware 3D Change Detection",
      description:
        "Compares two phone videos of a room and reports what was moved, added or removed in 3D, with position, size and a confidence score.",
      fullDescription:
        "Both videos are reconstructed jointly with VGGT, so they share one 3D frame, and the floor plus the phone height give metric scale. A point only counts as changed if a camera in the other video saw through that spot, which separates real changes from viewpoint, occlusion and missing coverage. Changed points are grouped into objects, CLIP names them, and a matching removal and addition are linked as a move.",
      technologies: [
        "PyTorch",
        "VGGT",
        "CLIP",
        "Point Clouds",
        "Multi-view Geometry",
      ],
      category: "Computer Vision",
      icon: Camera,
      highlights: [
        "About 90% fewer false detections than a nearest-point diff",
        "9 confident detections on the held-out room, all at real changes",
        "4 of 4 changes found within 1 cm on a synthetic scene",
      ],
      challenges: [
        "Fitting joint reconstruction on an 8 GB GPU: 25 to 45 frames per pass, linked by anchor frames",
        "Alignment errors showing up as false changes",
        "CLIP naming the surroundings instead of the object",
      ],
      outcomes: [
        "Code frozen before analysing the held-out recordings",
        "Nothing confident reported when nothing changed",
        "All videos and reconstructions released",
      ],
      githubUrl:
        "https://github.com/nehith23/visibility-aware-3D-change-detection",
    },
    {
      id: "4",
      title:
        "Hybrid 3D Reconstruction Pipeline for Cultural Heritage Preservation",
      description:
        "Fused unsynchronised photogrammetry and Livox LiDAR, moved COLMAP poses into the LiDAR metric frame, and trained 3D Gaussian Splatting on the corrected poses.",
      fullDescription:
        "My MSc thesis at UCL. I captured 3,618 frames (iPhone 15 Pro stills and 4K video) plus Livox Mid-360 LiDAR through ROS 2 at three lighting levels. ICP in CloudCompare aligns the LiDAR cloud to the COLMAP reconstruction; my script applies that transform to every camera pose and 3D point and re-orthonormalises the rotations with SVD, so 3D Gaussian Splatting trains on metrically grounded poses.",
      technologies: [
        "COLMAP",
        "CloudCompare",
        "Livox LiDAR",
        "ROS 2",
        "3D Gaussian Splatting",
        "Python",
      ],
      category: "Computer Vision",
      icon: Camera,
      highlights: [
        "4.5 to 5.8 cm alignment RMS across six capture conditions",
        "Stills registered 95% of frames versus 77% for video",
        "Controlled lighting study at 80, 240 and 470 lux",
      ],
      challenges: [
        "No shared timestamp or trigger between the camera and the LiDAR",
        "COLMAP's arbitrary scale",
        "Specular glare under bright light",
      ],
      outcomes: [
        "Showed that brighter light (470 lux) made results worse, and traced it to specular glare",
        "Used stills for geometry and video frames as extra training views",
        "A low-cost pipeline on consumer hardware",
      ],
      githubUrl: "https://github.com/nehith23/hybrid-3d-reconstruction",
    },
    {
      id: "5",
      title: "ROS 2 Trajectory Navigation",
      description:
        "A ROS 2 Humble package for a TurtleBot3 in Gazebo: path smoothing, trajectory generation, Pure Pursuit tracking and a reactive LiDAR safety layer.",
      fullDescription:
        "Cubic spline smoothing turns discrete waypoints into a C2-continuous path, a trapezoidal velocity profile respects acceleration limits, Pure Pursuit tracks the path, and a LiDAR safety layer slows or stops the robot near obstacles. The algorithms are kept separate from ROS so they can be unit tested without it.",
      technologies: ["ROS 2", "Python", "Gazebo", "Pure Pursuit", "Docker"],
      category: "Robotics",
      icon: Zap,
      highlights: [
        "Cubic spline path smoothing with C2 continuity",
        "Trapezoidal velocity profile with acceleration limits",
        "Pure Pursuit controller with a LiDAR safety layer",
      ],
      challenges: [
        "Arc-length parameterisation for uniform spline sampling",
        "Slowing down on high-curvature segments",
        "Separating algorithm logic from ROS 2 nodes for unit testing",
      ],
      outcomes: [
        "0.4 cm mean cross-track error over a 9.59 m path in a kinematic simulation of the controller",
        "38 unit tests across all core modules",
        "Dockerised for reproducible runs",
      ],
      githubUrl: "https://github.com/nehith23/trajectory-navigation",
    },
    {
      id: "6",
      title: "Multi-Drone Swarm Control & Inspection Path Planning",
      description:
        "Team coursework: inspection path planning with TSP and A*, and centralised vs decentralised swarm control, flown on physical Crazyflie drones.",
      fullDescription:
        "For structural inspection, the waypoint order comes from a travelling salesman problem solved with simulated annealing, and A* plans collision-free paths on a 3D voxel occupancy grid. For the swarm, we compared centralised control (leader-follower plus a multi-agent path finding hybrid) against decentralised Boids, then flew the swarm controllers on physical Crazyflie drones.",
      technologies: [
        "Python",
        "Simulated Annealing",
        "A*",
        "Boids",
        "Crazyflie",
      ],
      category: "Robotics",
      icon: Zap,
      highlights: [
        "TSP ordering via simulated annealing",
        "3D A* on a voxel occupancy grid",
        "Swarm controllers flown on physical Crazyflie drones",
      ],
      challenges: [
        "Finding the visit order for inspection points in 3D",
        "Planning through dense obstacle fields",
        "Getting a Boids swarm through narrow passages",
      ],
      outcomes: [
        "Single-drone inspection succeeded in every test environment",
        "Centralised control handled narrow passages and moving obstacles where Boids failed",
        "Boids was faster in open formation flight",
      ],
      githubUrl: "https://github.com/nehith23/uav-navigation-and-swarm-control",
    },
    {
      id: "7",
      title: "Estimation, SLAM & Control",
      description:
        "UCL coursework: EKF with MPC for a simulated differential-drive robot, factor graph SLAM against EKF-SLAM, and ORB-SLAM2 evaluation on KITTI.",
      fullDescription:
        "In a team project, combined an EKF with MPC for a simulated differential-drive robot in PyBullet, using noisy range-bearing measurements from 20 landmarks. Individually, compared factor graph SLAM (g2o) against EKF-SLAM and evaluated monocular ORB-SLAM2 on the KITTI and TUM benchmarks, testing how feature count, loop closure and outlier rejection affect accuracy.",
      technologies: ["EKF", "MPC", "g2o", "ORB-SLAM2", "PyBullet", "KITTI"],
      category: "Robotics",
      icon: Brain,
      highlights: [
        "EKF with MPC: 1.4 to 9.8 cm steady-state error from three start positions",
        "The factor graph drifted less than EKF-SLAM",
        "ORB-SLAM2 on KITTI 07: 4.91 m RMSE",
      ],
      challenges: [
        "Filtering noisy range-bearing measurements",
        "The cost of full factor graph re-optimisation at every step",
        "Scale drift in monocular SLAM",
      ],
      outcomes: [
        "Without loop closure, KITTI 07 RMSE rose to 6.51 m",
        "Without outlier rejection, it rose to 6.87 m",
        "Pruning landmark observations cut optimisation time with little loss in accuracy",
      ],
      githubUrl: "https://github.com/nehith23/Robot-Vision-and-Navigation",
    },
    {
      id: "8",
      title: "Precision Manipulation & Adaptive Classification",
      description:
        "Team coursework: perception and grasp planning for a simulated Franka Panda in Gazebo that picks, classifies and places noughts and crosses.",
      fullDescription:
        "The point cloud is segmented with height and range filters plus Euclidean clustering. Each cluster is projected to a 2D binary image, and OpenCV contours give its orientation and tell noughts from crosses by their holes. Grasps are planned per shape and aligned to that orientation, the table height is detected automatically, and target objects are retrieved from cluttered scenes with obstacles.",
      technologies: ["C++", "PCL", "MoveIt", "Gazebo", "OpenCV"],
      category: "Robotics",
      icon: Cpu,
      highlights: [
        "Point cloud segmentation and Euclidean clustering",
        "Shape-specific, orientation-aware grasp planning",
        "Automatic table height detection",
      ],
      challenges: [
        "Telling noughts from crosses at any rotation",
        "Variable table heights",
        "Cluttered scenes with obstacles",
      ],
      outcomes: [
        "Reliable pick and place of both shapes",
        "Shape classification against reference shapes",
        "Object retrieval in cluttered scenes",
      ],
      githubUrl:
        "https://github.com/nehith23/Pick-n-Place-manipulation-using-7-DOF-robot-arm",
    },
  ];

  const categories = ["All", "Computer Vision", "Robotics", "AI/ML"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filteredByCategory =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const filteredProjects = showAll
    ? filteredByCategory
    : filteredByCategory.slice(0, 4);
  const hasMore = filteredByCategory.length > 4;

  const handleViewProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="min-h-screen py-24 bg-background relative"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-medium mb-6"
          >
            Projects
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-full h-[1px] bg-white/10 mb-8"
          />

          {/* Categories */}
          <div className="flex flex-wrap gap-4">
            {categories.map((category, idx) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-sm tracking-widest uppercase py-2 px-1 relative transition-colors ${
                  selectedCategory === category
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
                {selectedCategory === category && (
                  <motion.div
                    layoutId="categoryIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative h-full"
              >
                <div
                  className="h-full bg-card/30 backdrop-blur-sm border border-white/5 p-8 rounded-xl hover:border-accent/30 transition-all duration-300 flex flex-col cursor-pointer"
                  onClick={() => handleViewProject(project)}
                >
                  <div className="flex justify-between items-start mb-6">
                    <Badge
                      variant="outline"
                      className="bg-accent/10 text-accent border-accent/20 hover:bg-accent/20 font-normal tracking-wide"
                    >
                      {project.category}
                    </Badge>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transform group-hover:translate-x-1 transition-all" />
                  </div>

                  <h3 className="text-2xl font-display font-medium mb-4 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed flex-grow mb-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted-foreground/70 uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More / Show Less */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-12"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 text-sm uppercase tracking-widest text-accent border border-accent/30 rounded-xl hover:bg-accent/10 transition-all duration-300"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </motion.div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
