import {
    createColumnHelper,
} from '@tanstack/react-table'

import { type Detection } from "@/types"

const columnHelper = createColumnHelper<Detection>()

export const columns = [
    columnHelper.accessor('eyed', {
        header: () => <span>EyeD</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('severity', {
        header: () => <span>Severity</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('title', {
        header: () => <span>Title</span>,
        cell: (info) => info.getValue(),
        filterFn: 'includesString',
    }),
    columnHelper.accessor('status', {
        header: () => <span>Status</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('resolutionStatus', {
        header: () => <span>Resolution status</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('service', {
        header: () => <span>Service</span>,
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('categoryRef', {
        header: () => <span>Category</span>,
        cell: (info) => info.getValue(),
    }),
]