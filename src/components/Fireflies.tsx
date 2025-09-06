import React, { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";

interface Firefly {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speedX: number;
  speedY: number;
  glowIntensity: number;
}

const Fireflies: React.FC = () => {
  const { theme } = useTheme();
  const [fireflies, setFireflies] = useState<Firefly[]>([]);

  useEffect(() => {
    if (theme !== "dark") return;

    // 创建萤火虫
    const createFireflies = () => {
      const newFireflies: Firefly[] = [];
      const count = 8; // 萤火虫数量

      for (let i = 0; i < count; i++) {
        newFireflies.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 4 + 4, // 4-8px
          opacity: Math.random() * 0.8 + 0.2, // 0.2-1
          speedX: (Math.random() - 0.5) * 0.4, // -0.2 to 0.2
          speedY: (Math.random() - 0.5) * 0.4,
          glowIntensity: Math.random() * 0.5 + 0.5, // 0.5-1
        });
      }
      setFireflies(newFireflies);
    };

    createFireflies();

    // 动画循环
    const animateFireflies = () => {
      setFireflies((prev) =>
        prev.map((firefly) => {
          let newX = firefly.x + firefly.speedX;
          let newY = firefly.y + firefly.speedY;

          // 边界检测和反弹
          if (newX < 0 || newX > window.innerWidth) {
            firefly.speedX *= -1;
            newX = Math.max(0, Math.min(window.innerWidth, newX));
          }
          if (newY < 0 || newY > window.innerHeight) {
            firefly.speedY *= -1;
            newY = Math.max(0, Math.min(window.innerHeight, newY));
          }

          // 随机改变方向
          if (Math.random() < 0.015) {
            firefly.speedX += (Math.random() - 0.5) * 0.08;
            firefly.speedY += (Math.random() - 0.5) * 0.08;

            // 限制速度
            firefly.speedX = Math.max(-0.4, Math.min(0.4, firefly.speedX));
            firefly.speedY = Math.max(-0.4, Math.min(0.4, firefly.speedY));
          }

          // 闪烁效果
          let newOpacity = firefly.opacity;
          if (Math.random() < 0.05) {
            newOpacity = Math.random() * 0.8 + 0.2;
          }

          return {
            ...firefly,
            x: newX,
            y: newY,
            opacity: newOpacity,
          };
        })
      );
    };

    const interval = setInterval(animateFireflies, 60);

    // 窗口大小改变时重新创建萤火虫
    const handleResize = () => {
      createFireflies();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme]);

  // 只在黑夜模式显示
  if (theme !== "dark") return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {fireflies.map((firefly) => (
        <div
          key={firefly.id}
          className="absolute rounded-full animate-pulse"
          style={{
            left: `${firefly.x}px`,
            top: `${firefly.y}px`,
            width: `${firefly.size}px`,
            height: `${firefly.size}px`,
            opacity: firefly.opacity,
            background: `radial-gradient(circle, 
              rgba(255, 255, 150, ${firefly.glowIntensity}) 0%, 
              rgba(255, 255, 100, ${firefly.glowIntensity * 0.8}) 30%, 
              rgba(150, 255, 150, ${firefly.glowIntensity * 0.6}) 60%, 
              transparent 100%)`,
            boxShadow: `
              0 0 ${firefly.size * 2}px rgba(255, 255, 150, ${
              firefly.opacity * 0.8
            }),
              0 0 ${firefly.size * 4}px rgba(255, 255, 100, ${
              firefly.opacity * 0.4
            }),
              0 0 ${firefly.size * 6}px rgba(150, 255, 150, ${
              firefly.opacity * 0.2
            })
            `,
            filter: "blur(0.5px)",
            transition: "opacity 0.3s ease-in-out",
          }}
        />
      ))}
    </div>
  );
};

export default Fireflies;
