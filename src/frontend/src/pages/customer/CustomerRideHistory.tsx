import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Car,
  Clock,
  CreditCard,
  MapPin,
  Star,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RideCardSkeleton } from "../../components/shared/LoadingSkeleton";
import { t } from "../../i18n/translations";
import { getCustomerRides } from "../../lib/api";
import { MOCK_DRIVERS, VEHICLE_CONFIGS } from "../../lib/mockData";
import { useAppStore } from "../../stores/appStore";
import type { Ride } from "../../types";

type FilterTab = "All" | "Completed" | "Cancelled";

const STATUS_VARIANT: Record<
  string,
  "default" | "destructive" | "secondary" | "outline"
> = {
  Completed: "default",
  Cancelled: "destructive",
  InProgress: "secondary",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant={STATUS_VARIANT[status] ?? "outline"}
      className={`text-xs ${
        status === "Completed"
          ? "bg-green-500/20 text-green-400 border-green-500/30"
          : ""
      }`}
    >
      {status}
    </Badge>
  );
}

function RideDetailModal({
  ride,
  open,
  onClose,
  language,
}: {
  ride: Ride | null;
  open: boolean;
  onClose: () => void;
  language: string;
}) {
  if (!ride) return null;
  const driver = MOCK_DRIVERS.find((d) => d.id === ride.driverId);
  const vehicleCfg = VEHICLE_CONFIGS.find((v) => v.type === ride.vehicleType);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-sm"
        data-ocid="customer_history.detail_dialog"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <span>{vehicleCfg?.icon ?? "🚗"}</span>
            {vehicleCfg?.label ?? ride.vehicleType}
            <StatusBadge status={ride.status} />
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Route */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("pickupLocation", language as "en" | "ur")}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {ride.pickup.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {ride.pickup.address}
                </p>
              </div>
            </div>
            <div className="ml-1 border-l-2 border-dashed border-border h-4" />
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-destructive shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("dropLocation", language as "en" | "ur")}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {ride.dropoff.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {ride.dropoff.address}
                </p>
              </div>
            </div>
          </div>

          {/* Driver */}
          {driver && (
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
              <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  {driver.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {driver.vehicleNumber}
                </p>
              </div>
              <div className="flex items-center gap-0.5">
                <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                <span className="text-xs font-bold text-foreground">
                  {driver.rating}
                </span>
              </div>
            </div>
          )}

          {/* Fare breakdown */}
          {ride.fare > 0 && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-xs font-semibold text-muted-foreground mb-2">
                {t("fareBreakdown", language as "en" | "ur")}
              </p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">
                    {t("distance", language as "en" | "ur")}
                  </span>
                  <span className="text-foreground">{ride.distance} km</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">
                    {t("paymentMethod", language as "en" | "ur")}
                  </span>
                  <span className="text-foreground">{ride.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-1 border-t border-border">
                  <span className="text-foreground">
                    {t("totalFare", language as "en" | "ur")}
                  </span>
                  <span className="text-primary">Rs. {ride.fare}</span>
                </div>
              </div>
            </div>
          )}

          {/* Rating given */}
          {ride.customerRating && (
            <div className="flex items-center gap-2">
              <p className="text-xs text-muted-foreground">
                {language === "ur" ? "آپ کی ریٹنگ" : "Your Rating"}:
              </p>
              <div className="flex gap-0.5">
                {["1", "2", "3", "4", "5"]
                  .slice(0, ride.customerRating)
                  .map((k) => (
                    <Star
                      key={k}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
              </div>
            </div>
          )}

          {/* Date */}
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {new Date(ride.createdAt).toLocaleString()}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function CustomerRideHistory() {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const customer = useAppStore((s) => s.currentCustomer)!;
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);

  useEffect(() => {
    getCustomerRides(customer.id).then((r) => {
      setRides(r);
      setLoading(false);
    });
  }, [customer.id]);

  const filteredRides =
    activeFilter === "All"
      ? rides
      : rides.filter((r) => r.status === activeFilter);

  const completedCount = rides.filter((r) => r.status === "Completed").length;
  const totalSpent = rides
    .filter((r) => r.status === "Completed")
    .reduce((a, r) => a + r.fare, 0);

  const TABS: FilterTab[] = ["All", "Completed", "Cancelled"];

  return (
    <div
      className="min-h-screen bg-background"
      data-ocid="customer_history.page"
    >
      <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/customer/profile")}
          data-ocid="customer_history.back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-foreground flex-1">
          {t("rideHistory", language)}
        </h1>
        <Badge variant="outline">
          {rides.length} {language === "ur" ? "سواریاں" : "rides"}
        </Badge>
      </header>

      {/* Summary */}
      <div className="bg-card border-b border-border p-4 grid grid-cols-2 gap-3">
        <div className="p-3 bg-green-500/10 rounded-xl text-center border border-green-500/20">
          <div className="text-2xl font-black text-green-400">
            {completedCount}
          </div>
          <div className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-0.5">
            <Car className="w-3 h-3" />{" "}
            {language === "ur" ? "مکمل" : "Completed"}
          </div>
        </div>
        <div className="p-3 bg-primary/10 rounded-xl text-center border border-primary/20">
          <div className="text-2xl font-black text-primary">
            Rs. {totalSpent}
          </div>
          <div className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-0.5">
            <CreditCard className="w-3 h-3" />{" "}
            {language === "ur" ? "کل خرچ" : "Total Spent"}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-card border-b border-border px-4 flex gap-1 pt-2 pb-0">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-smooth ${
              activeFilter === tab
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            data-ocid={`customer_history.filter.${tab.toLowerCase()}`}
          >
            {tab === "All" && (language === "ur" ? "سب" : "All")}
            {tab === "Completed" && (language === "ur" ? "مکمل" : "Completed")}
            {tab === "Cancelled" && (language === "ur" ? "منسوخ" : "Cancelled")}
            {tab !== "All" && (
              <span className="ml-1.5 text-xs opacity-60">
                ({rides.filter((r) => r.status === tab).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Ride List */}
      <div className="p-4 space-y-3">
        {loading ? (
          ["a", "b", "c", "d"].map((k) => <RideCardSkeleton key={k} />)
        ) : filteredRides.length === 0 ? (
          <div
            className="text-center py-16"
            data-ocid="customer_history.empty_state"
          >
            <div className="text-5xl mb-4">🚗</div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              {t("noRidesYet", language)}
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              {language === "ur"
                ? "گوادر میں اپنی پہلی سواری بک کریں"
                : "Book your first ride in Gwadar"}
            </p>
            <Button
              onClick={() => navigate("/customer/home")}
              data-ocid="customer_history.book_cta"
            >
              {language === "ur" ? "سواری بک کریں" : "Book a Ride"}
            </Button>
          </div>
        ) : (
          filteredRides.map((ride, idx) => {
            const driver = MOCK_DRIVERS.find((d) => d.id === ride.driverId);
            const vehicleCfg = VEHICLE_CONFIGS.find(
              (v) => v.type === ride.vehicleType,
            );
            return (
              <button
                key={ride.id}
                type="button"
                className="w-full text-left bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-smooth animate-float-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
                onClick={() => setSelectedRide(ride)}
                data-ocid={`customer_history.item.${idx + 1}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{vehicleCfg?.icon ?? "🚗"}</span>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {vehicleCfg?.label ?? ride.vehicleType}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {driver?.name ??
                          (language === "ur"
                            ? "نامعلوم ڈرائیور"
                            : "Unknown driver")}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={ride.status} />
                    <p className="text-sm font-bold text-primary block mt-1">
                      {ride.fare > 0 ? `Rs. ${ride.fare}` : "—"}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                    <p className="text-xs text-foreground truncate">
                      {ride.pickup.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-destructive shrink-0" />
                    <p className="text-xs text-foreground truncate">
                      {ride.dropoff.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" /> {ride.distance} km
                    <Clock className="w-3 h-3 ml-2" />
                    {new Date(ride.createdAt).toLocaleDateString()}
                  </div>
                  {ride.customerRating && (
                    <div className="flex items-center gap-0.5">
                      {["1", "2", "3", "4", "5"]
                        .slice(0, ride.customerRating)
                        .map((k) => (
                          <Star
                            key={k}
                            className="w-3 h-3 fill-primary text-primary"
                          />
                        ))}
                    </div>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>

      <RideDetailModal
        ride={selectedRide}
        open={!!selectedRide}
        onClose={() => setSelectedRide(null)}
        language={language}
      />
    </div>
  );
}
