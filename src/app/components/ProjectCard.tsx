import { motion } from "motion/react";
import { Link } from "react-router";
import { Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  year?: string;
  image: string;
  color: string;
  index?: number;
}

export function ProjectCard({ 
  id, 
  title, 
  category, 
  year, 
  image, 
  color, 
  index = 0 
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/work/${id}`}>
        <motion.div
          whileHover={{ y: -8 }}
          className="vinyl-card aspect-[4/5] bg-[#2A2A2A] group cursor-pointer relative overflow-hidden"
        >
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
          
          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F4E8D8] transform translate-y-4 group-hover:translate-y-0 transition-transform">
            <motion.div
              style={{ backgroundColor: color }}
              className="h-1 w-12 mb-3"
            />
            <h3 className="text-xl font-black uppercase italic mb-2">
              {title}
            </h3>
            <div className="flex items-center justify-between text-sm">
              <p className="text-[#E0A458] uppercase tracking-wider">
                {category}
              </p>
              {year && <p className="text-[#9CAF88]">{year}</p>}
            </div>
          </div>

          {/* Play Icon */}
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            whileHover={{ scale: 1, rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-[#F4E8D8] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100"
          >
            <Play className="text-[#F4E8D8]" fill="#F4E8D8" />
          </motion.div>

          {/* Year Badge */}
          {year && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-[#2A2A2A]/80 backdrop-blur-sm border border-[#F4E8D8]/30 text-[#F4E8D8] text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
              {year}
            </div>
          )}
        </motion.div>
      </Link>
    </motion.div>
  );
}
