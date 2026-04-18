import { motion } from "motion/react";
import { useRef } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useSound } from "../components/SoundEngine";
import { Headphones, BookOpen } from "lucide-react";

const draggables = [
  { id: "note-1", type: "note", content: "Shoot the rest of the short on 500T. Need that grain in the shadows.", color: "#F6D860", x: 10, y: 15, rot: -4 },
  { id: "img-1", type: "image", src: "https://images.unsplash.com/photo-1621644788102-2a781b0f5ee8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3NzYxODY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080", caption: "Color test #4", x: 60, y: 10, rot: 3, w: 280 },
  { id: "sticker-1", type: "sticker", content: "NO RULES", color: "#F8D3D8", x: 40, y: 40, rot: -15 },
  { id: "note-2", type: "note", content: "Call the lab about the 16mm development. Did they push it one stop or two?", color: "#D5E1DF", x: 75, y: 60, rot: 8 },
  { id: "music-1", type: "music", title: "Heavy rotation ↳ The Velvet Underground", x: 15, y: 70, rot: -2 },
  { id: "img-2", type: "image", src: "https://images.unsplash.com/photo-1498084055276-85dc02ac5ced?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhfGVufDF8fHx8MTc3NjE4NjYzMXww&ixlib=rb-4.1.0&q=80&w=1080", caption: "Gear breakdown", x: 45, y: 80, rot: -6, w: 240 }
];

export function BandhosLandPage() {
  const { playClick, playHover } = useSound();
  const constraintsRef = useRef(null);

  return (
    <div className="min-h-[120vh] bg-[var(--pastel-sand)] text-black relative overflow-hidden selection:bg-[#C3E1F2]">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="pt-32 pb-10 px-8 relative z-10 flex flex-col pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter mix-blend-difference text-white"
        >
          Bandho's Land
        </motion.h1>
        <p className="font-mono text-sm uppercase tracking-[0.2em] mt-4 max-w-sm mix-blend-difference text-white">
          Digital Playground. Drag things around. Mess up the desk.
        </p>
      </div>

      {/* Chaotic Drag Area */}
      <div className="absolute inset-0 mt-40 z-20" ref={constraintsRef}>
        {draggables.map((item) => (
          <motion.div
            key={item.id}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.2}
            whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 50, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, scale: 0.8, x: `${item.x}vw`, y: `${item.y}vh`, rotate: item.rot }}
            animate={{ opacity: 1, scale: 1, rotate: item.rot }}
            transition={{ type: "spring", damping: 20, stiffness: 200, delay: 0.1 }}
            onDragStart={playClick}
            onMouseEnter={playHover}
            className="absolute cursor-grab bg-white p-4 shadow-xl border border-black/5"
            style={{ 
              backgroundColor: item.type === 'note' ? item.color : "white",
              width: item.w || 250,
              left: `${item.x}vw`,
              top: `${item.y}vh`
            }}
          >
            {/* PIN graphic */}
            {item.type !== 'sticker' && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-500 shadow-sm border border-red-700" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, #ff8888, #cc0000)" }} />
            )}

            {item.type === 'note' && (
              <div className="font-serif text-lg leading-relaxed pt-2">
                {item.content}
              </div>
            )}

            {item.type === 'image' && (
              <div className="flex flex-col gap-2 pointer-events-none">
                <ImageWithFallback src={item.src!} alt={item.caption!} className="w-full h-auto" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-black/50 text-center">{item.caption}</span>
              </div>
            )}

            {item.type === 'sticker' && (
              <div 
                className="rounded-full w-32 h-32 flex items-center justify-center border-4 border-dashed border-red-500 p-0 m-0 relative -left-4 -top-4 shadow-none bg-transparent"
                style={{ backgroundColor: item.color }}
              >
                <span className="font-black italic text-xl text-red-500 whitespace-nowrap -rotate-12">{item.content}</span>
              </div>
            )}

            {item.type === 'music' && (
              <div className="flex items-center gap-4 bg-black text-white p-4 rounded-sm">
                <Headphones size={24} className="text-[#C3E1F2]" />
                <span className="font-mono text-xs tracking-wider uppercase">{item.title!}</span>
              </div>
            )}
          </motion.div>
        ))}
        
        {/* Books & Inspiration Fixed Corner */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 right-10 bg-white/80 backdrop-blur-md p-6 border-l-4 border-[#F5C7A9] shadow-lg max-w-xs pointer-events-auto"
        >
          <h3 className="font-serif italic font-bold text-xl mb-4 flex items-center gap-2">
            <BookOpen size={18} /> Currently Reading
          </h3>
          <ul className="space-y-3 font-mono text-xs uppercase tracking-widest text-black/60">
            <li>1. Sculpting in Time - Tarkovsky</li>
            <li className="line-through opacity-50">2. Notes on the Cinematographer</li>
            <li>3. In the Blink of an Eye - Walter Murch</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
