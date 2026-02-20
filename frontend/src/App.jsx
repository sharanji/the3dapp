import { useEffect, useState } from 'react';
import FloorPlanUploader from './components/FloorPlanUploader';
import SceneCanvas from './components/SceneCanvas';

function App() {
  const [floorPlanFile, setFloorPlanFile] = useState(null);
  const [generated, setGenerated] = useState(false);
  const [canvasElement, setCanvasElement] = useState(null);
  const [floorPlanUrl, setFloorPlanUrl] = useState(null);

  useEffect(() => {
    if (!floorPlanFile) {
      setFloorPlanUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(floorPlanFile);
    setFloorPlanUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [floorPlanFile]);

  const handleGenerate = () => {
    if (!floorPlanFile) return;
    setGenerated(true);
  };

  const handleFloorPlanSelect = (file) => {
    setGenerated(false);
    setFloorPlanFile(file);
  };

  const handleNewPlan = () => {
    setGenerated(false);
    setFloorPlanFile(null);
  };

  const handleSaveImage = () => {
    if (!canvasElement) return;
    const imageUrl = canvasElement.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `interior-render-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">React + Three.js Frontend</p>
        <h1>InteriorForge 3D</h1>
        <p className="subtitle">
          Upload a floor plan, generate a 3D interior concept, and save the rendered view.
        </p>
      </header>

      <main className="workspace">
        <section className="control-panel">
          <FloorPlanUploader floorPlanFile={floorPlanFile} floorPlanUrl={floorPlanUrl} onFileSelect={handleFloorPlanSelect} />

          <div className="actions">
            <button className="btn btn-primary" onClick={handleGenerate} disabled={!floorPlanFile}>
              Generate 3D Interior
            </button>
            <button className="btn" onClick={handleSaveImage} disabled={!generated || !canvasElement}>
              Save 3D View
            </button>
            <button className="btn btn-ghost" onClick={handleNewPlan} disabled={!floorPlanFile && !generated}>
              Reset
            </button>
          </div>

          <div className="status-card">
            <h2>Status</h2>
            <p>{!floorPlanFile ? 'Waiting for floor plan upload.' : !generated ? 'Floor plan ready. Click generate.' : '3D preview generated.'}</p>
          </div>
        </section>

        <section className="preview-panel">
          <SceneCanvas floorPlanUrl={floorPlanUrl} generated={generated} onCanvasReady={setCanvasElement} />
        </section>
      </main>
    </div>
  );
}

export default App;
