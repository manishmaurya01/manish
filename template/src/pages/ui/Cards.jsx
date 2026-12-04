import { ArrowUpRight, Compass, Layers, Sparkles, Zap } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader, CardBody, CardFooter } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Avatar from "../../components/ui/Avatar";
import ProgressBar from "../../components/ui/ProgressBar";

export default function Cards() {
  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Cards"
        subtitle="The workhorse surface of the admin system — headers, bodies, footers and feature variants."
      />

      <div className="stack">
        <div className="grid-3">
          <Card>
            <CardHeader title="Standard card" subtitle="Header, body and footer." />
            <CardBody>
              <p className="text-sm muted">
                Cards group related content and actions. Keep one idea per card
                and use the header for context, not decoration.
              </p>
            </CardBody>
            <CardFooter>
              <Button size="sm" variant="outline">Secondary</Button>
              <Button size="sm">Primary</Button>
            </CardFooter>
          </Card>

          <Card hover>
            <CardHeader title="Hoverable card" subtitle="Lifts on pointer devices." action={<Badge tone="primary">Hover me</Badge>} />
            <CardBody>
              <p className="text-sm muted">
                Use hover elevation for cards that navigate or open details.
                Avoid it for static information.
              </p>
            </CardBody>
          </Card>

          <Card className="card-dark">
            <CardHeader title="Dark surface" subtitle="For emphasis blocks and promotional content." />
            <CardBody>
              <p className="text-sm" style={{ color: "#b9c4dc" }}>
                The card-dark variant uses the navy surface token rather than
                pure black so it sits comfortably inside light mode.
              </p>
              <Button size="sm" className="mt-16">Upgrade plan <ArrowUpRight size={14} /></Button>
            </CardBody>
          </Card>
        </div>

        <div className="grid-2">
          <Card>
            <CardHeader title="Statistic card" subtitle="Single number with supporting context." action={<span className="stat-icon primary"><Zap size={18} /></span>} />
            <CardBody>
              <div className="big-number">$482,640</div>
              <div className="row gap-8 mt-8">
                <span className="trend up">+9.8%</span>
                <span className="text-xs muted">vs previous period</span>
              </div>
              <div className="divider my-16" />
              <ProgressBar value={82} tone="primary" label="Annual target" />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Media card" subtitle="Visual content with an overlay action." />
            <div className="media-card">
              <div className="media-art" aria-hidden="true">
                <span className="media-orb one" />
                <span className="media-orb two" />
                <Layers size={30} />
              </div>
              <div className="media-body">
                <Badge tone="violet">Design system</Badge>
                <h3>Build interfaces faster</h3>
                <p className="text-xs muted">
                  Reusable primitives, tokens and layout patterns that stay
                  consistent across every screen.
                </p>
                <Button size="sm" variant="outline" icon={Compass} className="mt-12">Explore</Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid-3">
          <Card>
            <CardHeader title="Team card" subtitle="Owners and status" action={<Badge tone="success" dot>Online</Badge>} />
            <CardBody>
              <div className="row gap-12">
                <Avatar name="Sarah Chen" size="lg" tone={1} status="online" />
                <div>
                  <div className="strong">Sarah Chen</div>
                  <div className="text-xs muted">Product Designer</div>
                  <div className="text-xs muted">sarah@nexora.io</div>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Metric card" subtitle="Compact KPI" />
            <CardBody>
              <div className="row-between">
                <div>
                  <div className="stat-label">Active users</div>
                  <div className="stat-value">12,840</div>
                </div>
                <span className="stat-icon aqua"><Sparkles size={19} /></span>
              </div>
              <ProgressBar value={74} tone="aqua" thin className="mt-16" />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Empty card" subtitle="Placeholder content" />
            <CardBody>
              <div className="empty-state compact">
                <div className="empty-icon"><Layers size={22} /></div>
                <h3>No widgets yet</h3>
                <p>Add a widget to start building your overview.</p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
