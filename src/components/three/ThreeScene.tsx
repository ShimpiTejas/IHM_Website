import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  className?: string;
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;
    
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Create infinite symbol particles
    const createInfiniteSymbol = () => {
      const particles = new THREE.Group();
      const particleCount = 1000;
      
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      
      for (let i = 0; i < particleCount; i++) {
        const t = (i / particleCount) * Math.PI * 2;
        const size = 2; // Size of the infinity symbol
        
        // Parametric equations for infinity symbol (lemniscate of Bernoulli)
        const x = (size * Math.cos(t)) / (1 + Math.sin(t) * Math.sin(t));
        const y = (size * Math.cos(t) * Math.sin(t)) / (1 + Math.sin(t) * Math.sin(t));
        
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5; // Add some depth
        
        // Create gradient colors from gold to white
        const color = new THREE.Color();
        const hue = 0.12; // Gold hue
        const saturation = 0.8 - (Math.sin(t) * 0.3);
        const lightness = 0.5 + (Math.cos(t) * 0.2);
        color.setHSL(hue, saturation, lightness);
        
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      
      const material = new THREE.PointsMaterial({
        size: 0.03,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      
      const points = new THREE.Points(geometry, material);
      particles.add(points);
      
      return particles;
    };
    
    const infiniteSymbol = createInfiniteSymbol();
    scene.add(infiniteSymbol);
    
    // Create ambient particles
    const createAmbientParticles = () => {
      const geometry = new THREE.BufferGeometry();
      const particleCount = 300;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
        
        const color = new THREE.Color();
        color.setHSL(0.12, 0.8, Math.random() * 0.3 + 0.4);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      
      const material = new THREE.PointsMaterial({
        size: 0.02,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      
      return new THREE.Points(geometry, material);
    };
    
    const ambientParticles = createAmbientParticles();
    scene.add(ambientParticles);
    
    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Scroll-based animation
    let scrollPercent = 0;
    const handleScroll = () => {
      scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Animation loop
    const clock = new THREE.Clock();
    
    const animate = () => {
      const time = clock.getElapsedTime();
      
      // Rotate infinite symbol
      infiniteSymbol.rotation.z = time * 0.2;
      infiniteSymbol.rotation.x = Math.sin(time * 0.2) * 0.1;
      infiniteSymbol.rotation.y = Math.cos(time * 0.2) * 0.1;
      
      // Scroll-based camera movement
      camera.position.y = -scrollPercent * 2;
      camera.lookAt(scene.position);
      
      // Animate ambient particles
      ambientParticles.rotation.y = time * 0.05;
      ambientParticles.rotation.x = time * 0.03;
      
      // Pulse effect
      const scale = 1 + Math.sin(time * 2) * 0.05;
      infiniteSymbol.scale.set(scale, scale, scale);
      
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return <div ref={containerRef} className={`h-full w-full absolute top-0 left-0 ${className}`} />;
};

export default ThreeScene;