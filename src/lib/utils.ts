import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

import { type Service } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatValueForDisplay(value: string) {
  const replaced = value.replaceAll("_", " ")
  return replaced.charAt(0).toUpperCase() + replaced.slice(1)
}

export function formatServiceName(service?: Service) {
  switch (service) {
    case 'defender_for_endpoint':
      return "Defender for Endpoint"
    case "mcafee":
      return "McAfee"
    case "norton_antivirus":
      return "Norton AntiVirus"
    case "sentinel":
      return "Sentinel"
    default:
      return ""
  }
}