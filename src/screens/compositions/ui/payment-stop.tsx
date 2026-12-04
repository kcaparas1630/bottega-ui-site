import { type Delivery, price } from "../model/checkout-order";

export function PaymentStop({
  delivery,
  totalPence,
}: {
  delivery: Delivery;
  totalPence: number;
}) {
  return (
    <div className="grid justify-items-start gap-4">
      <p role="status" className="text-2xl font-extrabold tracking-[-0.02em]">
        Payment is where this demo stops.
      </p>
      <p className="max-w-[36rem] text-lg leading-relaxed font-medium text-timetable-grey">
        Nothing was charged and nothing was sent. The order would total{" "}
        {price(totalPence)}, delivered to {delivery.name.trim()} in{" "}
        {delivery.city}. Use the stepper to go back to the cart or the delivery
        details.
      </p>
    </div>
  );
}
