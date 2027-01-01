import type { ComponentType, SVGProps } from "react";
import { Brackets } from "@untitledui/icons/Brackets";
import { Browser } from "@untitledui/icons/Browser";
import { Cloud01 } from "@untitledui/icons/Cloud01";
import { Code01 } from "@untitledui/icons/Code01";
import { LayersThree01 } from "@untitledui/icons/LayersThree01";
import { LifeBuoy01 } from "@untitledui/icons/LifeBuoy01";
import { Monitor01 } from "@untitledui/icons/Monitor01";
import { PenTool01 } from "@untitledui/icons/PenTool01";
import { Phone } from "@untitledui/icons/Phone";
import { ShoppingBag01 } from "@untitledui/icons/ShoppingBag01";
import type { ServiceIconProps } from "./service";

type UntitledIconProps = SVGProps<SVGSVGElement> & {
  color?: string;
  size?: number;
};

const icons: Record<string, ComponentType<UntitledIconProps>> = {
  "custom-software": Code01,
  "web-app": Browser,
  "mobile-app": Phone,
  api: Brackets,
  cloud: Cloud01,
  design: PenTool01,
  ecommerce: ShoppingBag01,
  saas: LayersThree01,
  support: LifeBuoy01,
};

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = icons[name] ?? Monitor01;

  return <Icon aria-hidden="true" className={className} size={24} />;
}

export default ServiceIcon;
