import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";

export default function Blank() {
  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="Blank page"
        subtitle="A clean starting point for your own content."
      />
      <Card>
        <CardHeader title="Start here" subtitle="Duplicate this page to build a new screen." />
        <div className="card-body blank-body">
          <p className="text-sm muted">
            This page uses the standard admin shell and page header, so your new
            screen inherits breadcrumbs, navigation and the theme automatically.
          </p>
        </div>
      </Card>
    </div>
  );
}
