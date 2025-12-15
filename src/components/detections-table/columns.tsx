import {
    createColumnHelper,
} from '@tanstack/react-table'
import { format } from "date-fns";

import { type Detection, type Service } from "@/types"

const columnHelper = createColumnHelper<Detection>()

export const columns = [
    columnHelper.accessor('eyed', {
        header: () => <span>EyeD</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('severity', {
        header: () => <span>Severity</span>,
        cell: (info) => formatValueForDisplay(info.getValue() ?? ""),
        filterFn: 'equals',
    }),
    columnHelper.accessor('title', {
        header: () => <span>Title</span>,
        cell: (info) => info.getValue(),
        filterFn: 'includesString',
    }),
    columnHelper.accessor('status', {
        header: () => <span>Status</span>,
        cell: (info) => formatValueForDisplay(info.getValue() ?? ""),
    }),
    columnHelper.accessor('resolutionStatus', {
        header: () => <span>Resolution status</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('service', {
        header: () => <span>Service</span>,
        cell: (info) => formatServiceName(info.getValue()),
    }),
    columnHelper.accessor('categoryRef', {
        header: () => <span>Category</span>,
        cell: (info) => formatValueForDisplay(info.getValue() ?? ''),
    }),
    columnHelper.accessor('createdAt', {
        header: () => <span>Created at</span>,
        cell: (info) => format(info.getValue() ?? '', 'dd/MM/yyyy HH:mm'
        ),
    }),
]

function formatValueForDisplay(value: string) {
    const replaced = value.replaceAll("_", " ")
    return replaced.charAt(0).toUpperCase() + replaced.slice(1)
}

function formatServiceName(service?: Service) {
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