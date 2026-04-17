import React, {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Card,
  Typography,
  Checkbox,
  Button,
} from "@material-tailwind/react";
import Pagination from "./pagination";
import TableHead from "./TableHead";
import TableBody from "./TableBody";
import { twMerge } from "tailwind-merge";

const MasterTable = forwardRef((props, ref) => {
  const {
    columns,
    rows = [],
    loading = false,
    pagination,
    onRowClick,
    className,
    color = "blue-gray",
    textcolor,

    /* Checkbox props */
    showCheckbox = false,
    selectedIds = [],
    onSelectAll,
    onSelectRow,
    primaryKey = "_id",
    onBulkAction,
    bulkActionLabel = "Delete Selected",
    showBulkActions = true,
  } = props;

  const containerRef = useRef(null);
  const [maxWidth, setMaxWidth] = useState(0);

  /* ---------- Width calculation ---------- */
  useEffect(() => {
    const calcWidth = () => {
      if (containerRef.current) {
        setMaxWidth(containerRef.current.offsetWidth - 48);
      }
    };

    calcWidth();
    window.addEventListener("resize", calcWidth);
    return () => window.removeEventListener("resize", calcWidth);
  }, []);

  /* ---------- Selection logic ---------- */
  const allIds = useMemo(
    () => rows.map((r) => r[primaryKey]).filter(Boolean),
    [rows, primaryKey]
  );

  const isAllSelected = useMemo(
    () =>
      allIds.length > 0 &&
      allIds.every((id) => selectedIds.includes(id)),
    [allIds, selectedIds]
  );

  const isSomeSelected = useMemo(
    () =>
      selectedIds.length > 0 &&
      selectedIds.length < allIds.length,
    [selectedIds, allIds]
  );

  const handleSelectAll = () => {
    if (onSelectAll) {
      onSelectAll(!isAllSelected, allIds);
    }
  };

  const handleRowSelect = (id) => {
    if (onSelectRow) {
      onSelectRow(id, !selectedIds.includes(id));
    }
  };

  /* ---------- Columns ---------- */
  const enhancedColumns = useMemo(() => {
    if (!showCheckbox) return columns;

    return [
      {
        key: "__checkbox",
        title: "",
        render: ({ row }) => (
          <Checkbox
            color="blue"
            checked={selectedIds.includes(row[primaryKey])}
            onChange={() => handleRowSelect(row[primaryKey])}
            className="h-4 w-4"
          />
        ),
      },
      ...columns,
    ];
  }, [showCheckbox, columns, selectedIds]);

  const headerColumns = useMemo(() => {
    if (!showCheckbox) return columns;

    return [
      {
        key: "__checkbox",
        title: (
          <Checkbox
            color="blue"
            checked={isAllSelected}
            onChange={handleSelectAll}
            inputRef={(el) => {
              if (el) el.indeterminate = isSomeSelected;
            }}
            className="h-4 w-4"
          />
        ),
      },
      ...columns,
    ];
  }, [showCheckbox, columns, isAllSelected, isSomeSelected]);

  /* ---------- Render ---------- */
  return (
    <Card
      ref={containerRef}
      className={twMerge(
        "w-full h-full p-4 overflow-hidden",
        className
      )}
    >
      {/* Bulk Actions */}
      {showCheckbox && showBulkActions && selectedIds.length > 0 && (
        <Card className="mb-4 flex items-center justify-between bg-blue-50 p-3 border border-blue-100 shadow-none">
          <Typography variant="small" color="blue">
            {selectedIds.length} item(s) selected
          </Typography>

          {onBulkAction && (
            <Button
              color="red"
              size="sm"
              onClick={() => onBulkAction(selectedIds)}
            >
              {bulkActionLabel}
            </Button>
          )}
        </Card>
      )}

      <div
        className="w-full overflow-auto rounded-md border border-blue-gray-100"
        style={{ maxWidth: maxWidth > 1184 ? maxWidth : "100%" }}
      >
        <table
          ref={ref}
          className="w-full min-w-max table-auto text-left"
        >
          <TableHead
            columns={headerColumns}
            loading={loading}
            color={color}
            textcolor={textcolor}
          />

          <TableBody
            rows={rows}
            columns={enhancedColumns}
            loading={loading}
            onRowClick={onRowClick}
          />
        </table>
      </div>

      {!!pagination && <Pagination {...pagination} />}
    </Card>
  );
});

MasterTable.displayName = "MasterTable";

export default MasterTable;