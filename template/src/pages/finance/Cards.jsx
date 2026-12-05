import { useState, useMemo } from "react";
import { CreditCard, Wallet, Download, RefreshCw, Plus } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { CardHeader } from "../../components/ui/Card";
import Modal from "../../components/ui/Modal";
import { CardWidget } from "../../components/finance";
import { cards } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const money = (value) => `₹${value.toLocaleString()}`;

const NETWORKS = ["Visa", "Mastercard", "RuPay", "Amex"];
const CARD_TYPES = ["Corporate", "Business", "Virtual", "Prepaid"];

export default function Cards() {
  const [cardList, setCardList] = useState(cards);
  const [openAdd, setOpenAdd] = useState(false);
  const [openPay, setOpenPay] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  const [addDraft, setAddDraft] = useState({
    name: "",
    type: "Corporate",
    network: "Visa",
    holder: "",
    limit: "",
    status: "Active",
  });

  const [payDraft, setPayDraft] = useState({
    amount: "",
    note: "",
  });

  const totalLimit = useMemo(
    () => cardList.reduce((sum, c) => sum + c.limit, 0),
    [cardList],
  );
  const totalSpent = useMemo(
    () => cardList.reduce((sum, c) => sum + c.spent, 0),
    [cardList],
  );
  const activeCards = cardList.filter((c) => c.status === "Active").length;

  const handleRemoveCard = (id) => {
    if (!window.confirm("Remove this card? This cannot be undone (demo).")) return;
    setCardList((current) => current.filter((c) => c.id !== id));
    showToast.success("Card removed", { description: "Card deleted successfully (demo)." });
  };

  const handleOpenPayment = (id) => {
    setSelectedCard(id);
    setPayDraft({ amount: "", note: "" });
    setOpenPay(true);
  };

  const handleAddCard = (event) => {
    event.preventDefault();
    if (
      !addDraft.name.trim() ||
      !addDraft.holder.trim() ||
      !Number(addDraft.limit)
    ) {
      showToast.warning("Missing details", { description: "Fill card name, holder and limit." });
      return;
    }
    const newCard = {
      id: `CRD-${1000 + cardList.length + 1}`,
      name: addDraft.name.trim(),
      last4: String(Math.floor(1000 + Math.random() * 9000)),
      holder: addDraft.holder.trim(),
      type: addDraft.type,
      network: addDraft.network,
      limit: Number(addDraft.limit),
      spent: 0,
      available: Number(addDraft.limit),
      status: addDraft.status,
      tone: "primary",
    };
    setCardList((current) => [newCard, ...current]);
    showToast.success("Card added", { description: `${newCard.network} card issued (demo).` });
    setAddDraft({ name: "", type: "Corporate", network: "Visa", holder: "", limit: "", status: "Active" });
    setOpenAdd(false);
  };

  const handleAddPayment = (event) => {
    event.preventDefault();
    if (!selectedCard || !Number(payDraft.amount)) {
      showToast.warning("Missing details", { description: "Enter a payment amount." });
      return;
    }
    setCardList((current) =>
      current.map((c) => {
        if (c.id !== selectedCard) return c;
        const spent = c.spent + Number(payDraft.amount);
        return {
          ...c,
          spent,
          available: c.available - Number(payDraft.amount),
        };
      }),
    );
    showToast.success("Payment added", { description: `₹${Number(payDraft.amount).toLocaleString()} paid on selected card (demo).` });
    setPayDraft({ amount: "", note: "" });
    setOpenPay(false);
    setSelectedCard(null);
  };

  const columns = [
    {
      key: "name",
      label: "Card",
      render: (row) => (
        <div className="table-cell">
          <div className="text-sm fw-700">{row.name}</div>
          <div className="text-xs muted">•••• {row.last4} · {row.network}</div>
        </div>
      ),
    },
    { key: "holder", label: "Holder", render: (row) => <span className="text-sm fw-700">{row.holder}</span> },
    { key: "limit", label: "Limit", render: (row) => <span className="strong">{money(row.limit)}</span> },
    { key: "spent", label: "Spent", render: (row) => <span className="strong">{money(row.spent)}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "action",
      label: "",
      sortable: false,
      render: () => (
        <button type="button" className="btn btn-ghost btn-sm">Manage</button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Finance · Cards"
        title="Corporate cards"
        subtitle="Issue, freeze, remove cards and add payments against them."
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => showToast.success("Cards refreshed", { description: "All card balances synced (demo)." })}
            >
              <RefreshCw size={16} /> Refresh
            </button>
            <Button size="sm" icon={Download} onClick={() => showToast.success("Card report exported", { description: "A demo CSV was generated." })}>Export</Button>
            <Button size="sm" icon={Plus} onClick={() => setOpenAdd(true)}>Add card</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        <div className="card card-pad">
          <span className="stat-icon">
            <CreditCard size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{cardList.length}</strong>
            <span className="text-xs muted">Cards issued</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <Wallet size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{money(totalLimit)}</strong>
            <span className="text-xs muted">Total limit</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <Wallet size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{money(totalSpent)}</strong>
            <span className="text-xs muted">Total spent</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <CreditCard size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{activeCards}</strong>
            <span className="text-xs muted">Active cards</span>
          </div>
        </div>
      </div>

      <div className="grid-2-1 mb-24">
        <div className="card card-pad">
          <CardHeader
            title="Cards"
            subtitle={`${activeCards} of ${cardList.length} cards active · Visa, Mastercard, RuPay, Amex`}
          />
          <div className="card-body">
            <div className="stack">
              {cardList.map((card) => (
                <CardWidget
                  key={card.id}
                  card={card}
                  onRemove={handleRemoveCard}
                  onAddPayment={handleOpenPayment}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <CardHeader title="Quick actions" subtitle="Manage cards" />
          <div className="card-body">
            <div className="stack gap-8">
              <Button size="sm" icon={Plus} onClick={() => setOpenAdd(true)}>
                Issue new card
              </Button>
              <Button size="sm" variant="outline" icon={Wallet} onClick={() => showToast.info("Card freeze", { description: "Freeze/unfreeze cards (demo)." })}>
                Freeze / unfreeze
              </Button>
              <Button size="sm" variant="outline" icon={Download} onClick={() => showToast.success("Statements exported", { description: "Card statements downloaded (demo)." })}>
                Download statements
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="card card-pad">
        <CardHeader
          title="Card register"
          subtitle="Full card ledger with limits and spends"
        />
        <div className="card-body">
          <DataTable
            columns={columns}
            rows={cardList}
            searchPlaceholder="Search cards by holder, name, network or last 4…"
            searchKeys={["name", "holder", "last4", "network", "type"]}
            filters={[
              {
                key: "type",
                label: "All types",
                options: CARD_TYPES.map((value) => ({ value, label: value })),
              },
              {
                key: "network",
                label: "All networks",
                options: NETWORKS.map((value) => ({ value, label: value })),
              },
              {
                key: "status",
                label: "All statuses",
                options: ["Active", "Blocked"].map((value) => ({ value, label: value })),
              },
            ]}
            pageSize={6}
            exportFileName="nexora-cards"
          />
        </div>
      </div>

      {/* Add card modal */}
      <Modal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        title="Issue new card"
        description="Create a new Visa, Mastercard, RuPay or Amex card."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpenAdd(false)}>
              Cancel
            </button>
            <button type="submit" form="add-card-form" className="btn">
              <Plus size={16} /> Issue card
            </button>
          </>
        }
      >
        <form id="add-card-form" className="stack" onSubmit={handleAddCard}>
          <div className="field">
            <label htmlFor="ac-name">Card name</label>
            <input
              id="ac-name"
              className="input"
              placeholder="e.g. Corporate Visa"
              value={addDraft.name}
              onChange={(e) => setAddDraft((d) => ({ ...d, name: e.target.value }))}
            />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="ac-type">Card type</label>
              <select
                id="ac-type"
                className="select"
                value={addDraft.type}
                onChange={(e) => setAddDraft((d) => ({ ...d, type: e.target.value }))}
              >
                {CARD_TYPES.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="ac-network">Network</label>
              <select
                id="ac-network"
                className="select"
                value={addDraft.network}
                onChange={(e) => setAddDraft((d) => ({ ...d, network: e.target.value }))}
              >
                {NETWORKS.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="ac-holder">Card holder</label>
              <input
                id="ac-holder"
                className="input"
                placeholder="Card holder name"
                value={addDraft.holder}
                onChange={(e) => setAddDraft((d) => ({ ...d, holder: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="ac-limit">Credit limit (₹)</label>
              <input
                id="ac-limit"
                type="number"
                className="input"
                placeholder="0"
                value={addDraft.limit}
                onChange={(e) => setAddDraft((d) => ({ ...d, limit: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="ac-status">Status</label>
              <select
                id="ac-status"
                className="select"
                value={addDraft.status}
                onChange={(e) => setAddDraft((d) => ({ ...d, status: e.target.value }))}
              >
                <option>Active</option>
                <option>Blocked</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>

      {/* Add payment modal */}
      <Modal
        open={openPay}
        onClose={() => setOpenPay(false)}
        title="Add payment"
        description={`Make a payment against ${selectedCard ? cardList.find((c) => c.id === selectedCard)?.name : ""} card.`}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpenPay(false)}>
              Cancel
            </button>
            <button type="submit" form="add-payment-form" className="btn">
              Pay now
            </button>
          </>
        }
      >
        <form id="add-payment-form" className="stack" onSubmit={handleAddPayment}>
          <div className="field">
            <label htmlFor="ap-card">Card</label>
            <select
              id="ap-card"
              className="select"
              disabled
              defaultValue={selectedCard ? cardList.find((c) => c.id === selectedCard)?.name : ""}
            >
              {cardList.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} •••• {c.last4}
                </option>
              ))}
            </select>
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="ap-amount">Amount (₹)</label>
              <input
                id="ap-amount"
                type="number"
                className="input"
                placeholder="0"
                value={payDraft.amount}
                onChange={(e) => setPayDraft((d) => ({ ...d, amount: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="ap-note">Note</label>
              <input
                id="ap-note"
                className="input"
                placeholder="Payment reference"
                value={payDraft.note}
                onChange={(e) => setPayDraft((d) => ({ ...d, note: e.target.value }))}
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
