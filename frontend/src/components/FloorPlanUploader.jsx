function FloorPlanUploader({ floorPlanFile, floorPlanUrl, onFileSelect }) {
  const handleChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onFileSelect(file);
  };

  return (
    <div className="uploader-card">
      <h2>1. Upload Floor Plan</h2>
      <label className="upload-zone" htmlFor="floor-plan-input">
        <input id="floor-plan-input" type="file" accept="image/*" onChange={handleChange} />
        <span>Drop image or click to browse</span>
      </label>

      {floorPlanFile && (
        <div className="preview-meta">
          <p><strong>File:</strong> {floorPlanFile.name}</p>
          <p><strong>Size:</strong> {(floorPlanFile.size / 1024).toFixed(1)} KB</p>
        </div>
      )}

      {floorPlanUrl && (
        <div className="floor-plan-thumb-wrap">
          <img className="floor-plan-thumb" src={floorPlanUrl} alt="Uploaded floor plan" />
        </div>
      )}
    </div>
  );
}

export default FloorPlanUploader;
