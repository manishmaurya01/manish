import { useState } from "react";
import {
  FileArchive,
  FileCode2,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Folder,
  Grid2X2,
  LayoutList,
  MoreHorizontal,
  Plus,
  Search,
  Upload,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { files } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const typeMeta = {
  folder: { icon: Folder, tone: "folder" },
  pdf: { icon: FileText, tone: "pdf" },
  sheet: { icon: FileSpreadsheet, tone: "sheet" },
  image: { icon: FileImage, tone: "image" },
  design: { icon: FileArchive, tone: "design" },
  doc: { icon: FileText, tone: "doc" },
  code: { icon: FileCode2, tone: "code" },
  video: { icon: FileVideo, tone: "video" },
};

export default function FileManager() {
  const [view, setView] = useState("grid");
  const [query, setQuery] = useState("");

  const list = files.filter((file) =>
    file.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="File manager"
        subtitle="Browse shared assets, exports and project documentation."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.info("Upload", { description: "File uploads are mocked in this demo." })}>
              <Upload size={15} /> Upload
            </button>
            <button type="button" className="btn btn-sm" onClick={() => showToast.success("Folder created", { description: "New folder added to this workspace (demo)." })}>
              <Plus size={15} /> New folder
            </button>
          </>
        }
      />

      <Card>
        <div className="file-toolbar">
          <div className="search-box">
            <Search size={15} />
            <input
              className="input"
              placeholder="Search files and folders"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search files"
            />
          </div>
          <div className="row gap-6">
            <Badge tone="primary">{list.length} items</Badge>
            <div className="segmented two" style={{ width: 92 }}>
              <button type="button" className={cx(view === "grid" && "active")} onClick={() => setView("grid")} aria-label="Grid view">
                <Grid2X2 size={14} />
              </button>
              <button type="button" className={cx(view === "list" && "active")} onClick={() => setView("list")} aria-label="List view">
                <LayoutList size={14} />
              </button>
            </div>
          </div>
        </div>

        {view === "grid" ? (
          <div className="file-grid">
            {list.map((file) => {
              const meta = typeMeta[file.type] || typeMeta.doc;
              const Icon = meta.icon;
              return (
                <article className="file-card" key={file.id}>
                  <div className="file-card-top">
                    <span className={`file-icon ${meta.tone}`}>
                      <Icon size={20} />
                    </span>
                    <button type="button" className="btn-icon sm" aria-label={`More options for ${file.name}`}>
                      <MoreHorizontal size={15} />
                    </button>
                  </div>
                  <strong className="file-name">{file.name}</strong>
                  <span className="text-xs muted">{file.size !== "—" ? file.size : "Folder"} · {file.modified}</span>
                  <div className="file-card-footer">
                    <span className="text-xs muted">{file.owner}</span>
                    {file.shared ? <Badge tone="primary">Shared</Badge> : <Badge>Private</Badge>}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Owner</th>
                  <th>Size</th>
                  <th>Modified</th>
                  <th>Sharing</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {list.map((file) => {
                  const meta = typeMeta[file.type] || typeMeta.doc;
                  const Icon = meta.icon;
                  return (
                    <tr key={file.id}>
                      <td>
                        <div className="table-cell">
                          <span className={`file-icon sm ${meta.tone}`}><Icon size={15} /></span>
                          <span className="strong">{file.name}</span>
                        </div>
                      </td>
                      <td>{file.owner}</td>
                      <td>{file.size}</td>
                      <td className="text-xs">{file.modified}</td>
                      <td>{file.shared ? <Badge tone="primary">Shared</Badge> : <Badge>Private</Badge>}</td>
                      <td style={{ textAlign: "right" }}>
                        <button type="button" className="btn-icon sm" aria-label="File options"><MoreHorizontal size={15} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
