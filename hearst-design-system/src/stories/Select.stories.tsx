import type { Meta, StoryObj } from "@storybook/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const meta: Meta = {
  title: "Hearst Plus/HDS Primitives/Select",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Shared accessible dropdown built on Base UI Select. Stories render the production wrapper used by the Research Cars filters, including its trigger, popover, selected item, focus, and disabled styles.",
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const vehicleTypes = ["SUV", "Sedan", "Truck", "Hatchback", "Coupe"];
const brands = ["Car and Driver", "Autoweek", "Road & Track", "MotorTrend", "Bring a Trailer"];

function FilterSelect({
  label,
  options,
  value = "any",
  open = false,
  disabled = false,
}: {
  label: string;
  options: string[];
  value?: string;
  open?: boolean;
  disabled?: boolean;
}) {
  const id = `storybook-select-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <label htmlFor={id} className="block w-full text-xs font-medium text-muted-foreground">
      {label}
      <Select defaultValue={value} defaultOpen={open} disabled={disabled}>
        <SelectTrigger
          id={id}
          className="mt-1.5 h-10 min-h-10 w-full rounded-lg border-input bg-background px-3 text-left text-sm font-normal text-foreground shadow-xs"
        >
          <SelectValue>{value === "any" ? "Any" : value}</SelectValue>
        </SelectTrigger>
        <SelectContent
          align="start"
          alignItemWithTrigger={false}
          className="max-h-[min(280px,var(--available-height))] rounded-lg border border-border bg-popover p-1 shadow-xl ring-1 ring-foreground/10"
        >
          <SelectItem value="any" className="min-h-10 px-3 pr-9 text-sm font-medium">
            Any
          </SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option} className="min-h-10 px-3 pr-9 text-sm font-medium">
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}

export const ResearchCarsFilter: Story = {
  render: () => (
    <div className="w-[280px] rounded-xl border border-border bg-card p-5">
      <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-foreground">
        Research cars
      </h2>
      <div className="space-y-3">
        <FilterSelect label="Type" options={vehicleTypes} />
        <FilterSelect label="Brand" options={brands} value="Car and Driver" />
        <FilterSelect label="Starting MSRP" options={["Under $35,000", "$35,000–$50,000", "$50,000 and up"]} />
        <FilterSelect label="Powertrain" options={["Gas", "Hybrid", "Electric"]} />
        <FilterSelect label="Minimum C/D rating" options={["7+", "8+", "9+", "9.5+"]} />
      </div>
    </div>
  ),
};

export const OpenDropdown: Story = {
  render: () => (
    <div className="w-[280px] rounded-xl border border-border bg-card p-5">
      <FilterSelect label="Type" options={vehicleTypes} open />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[280px] rounded-xl border border-border bg-card p-5">
      <FilterSelect label="Brand" options={brands} disabled />
    </div>
  ),
};
