import React, { useState } from "react";

type UploadedFile = {
  file: File;
  name: string;
  type: string;
  url: string;
};

const FileUploader = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles: UploadedFile[] = Array.from(e.target.files ?? []).map(
      (file) => ({
        file,
        name: file.name,
        type: file.type,
        url: URL.createObjectURL(file),
      })
    );
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const deleteFile = (index: number) => {
    URL.revokeObjectURL(files[index].url); // cleanup
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
  };

  return (
    <div className="row border px-0 py-3 rounded bg-light">
      {/* Upload Area */}
      <div className="col-md-6">
        <h5 className="mb-3">Supporting Evidence (PDF or Image)</h5>
        <input
          type="file"
          accept=".pdf,image/*"
          multiple
          onChange={handleUpload}
        />
      </div>

      {/* Preview Area */}
      <div className="col-md-6">
        <h5>Preview</h5>
        <div className="d-flex flex-wrap gap-2 bg-white p-2 border rounded">
          {files.map((file, index) => (
            <div
              key={index}
              className="position-relative border rounded overflow-hidden"
              style={{ width: 100, height: 100 }}
            >
              {file.type === "application/pdf" ? (
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-block text-center text-truncate p-2"
                  style={{ fontSize: "12px" }}
                >
                  📄 {file.name}
                </a>
              ) : (
                <img
                  src={file.url}
                  alt={file.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}

              <button
                onClick={() => deleteFile(index)}
                className="btn btn-danger btn-sm position-absolute top-0 end-0"
                style={{
                  width: 20,
                  height: 20,
                  fontSize: 10,
                  padding: 0,
                  lineHeight: 1,
                }}
                title="Delete"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FileUploader;
