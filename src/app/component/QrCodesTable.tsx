"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import { toast } from "react-toastify";
import { toPng } from "html-to-image";
import QRCode from "react-qr-code";
import JSZip from "jszip";
import { Button } from "react-bootstrap";

interface RoomData {
  rnumber: string;
  [key: string]: any;
}
interface Column {
  header: string;
  accessor: string;
}

interface QrCodesTableProps {
  data: RoomData[];
  rawData: RoomData[];
  heading?: string;
  columns: Column[];
}

const QrCodesTable: React.FC<QrCodesTableProps> = ({
  data = [],
  rawData = [],
  heading,
  columns = [],
}) => {
  const router = useRouter();
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const qrRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [isDownloadTriggered, setIsDownloadTriggered] = useState(false);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(data.map((item) => item.rnumber));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (rnumber: string) => {
    setSelectedRows((prev) =>
      prev.includes(rnumber)
        ? prev.filter((num) => num !== rnumber)
        : [...prev, rnumber]
    );
  };

  // Trigger download after QR codes are rendered
  useEffect(() => {
    if (isDownloadTriggered) {
      // Add slight delay to ensure QR codes are rendered
      const timeoutId = setTimeout(() => {
        handleDownload();
        setIsDownloadTriggered(false);
      }, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [isDownloadTriggered, selectedRows]);

  const handleDownload = async () => {
    if (selectedRows.length === 0) {
      toast.error("Please select at least one room to download");
      return;
    }

    setIsLoading(true);

    if (selectedRows.length === 1) {
      // Single QR code download
      const rnum = selectedRows[0];
      const room = rawData.find((r) => r.rnumber === rnum);
      if (!room) {
        toast.error("Room data not found");
        setIsLoading(false);
        return;
      }

      try {
        const node = qrRefs.current[rnum];
        console.log("QR node:", node);
        
        if (!node) {
          toast.error("QR code not rendered yet");
          setIsLoading(false);
          return;
        }
        const dataUrl = await toPng(node, { cacheBust: true });
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `room_${rnum}_qr.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("QR code downloaded successfully");
      } catch (err) {
        console.error("Download error:", err);
        toast.error("Failed to download QR code");
      }
    } else {
      // Multiple QR codes: ZIP download
      const zip = new JSZip();
      try {
        // Delay to ensure QR codes are rendered
        await new Promise((resolve) => setTimeout(resolve, 500));

        for (const rnum of selectedRows) {
          const node = qrRefs.current[rnum];
          if (node) {
            const dataUrl = await toPng(node, { cacheBust: true });
            const base64Data = dataUrl.split(",")[1];
            zip.file(`room_${rnum}_qr.png`, base64Data, { base64: true });
          }
        }
        const zipContent = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(zipContent);
        const link = document.createElement("a");
        link.href = url;
        link.download = "room_qr_codes.zip";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        toast.success("QR codes ZIP downloaded successfully");
      } catch (err) {
        console.error("ZIP download error:", err);
        toast.error("Failed to download ZIP");
      }
    }

    setIsLoading(false);
  };

  const formattedData = data.map((item) => {
    const isChecked = selectedRows.includes(item.rnumber);
    return {
      ...item,
      displayRnumber: (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => handleSelectRow(item.rnumber)}
          />
          {item.rnumber}
        </div>
      ),
      code: "QR Available",
    };
  });

  // When user clicks "Download" button, set trigger and re-render QR codes
  const handleButtonClick = () => {
    console.log("Download button clicked");
    setIsDownloadTriggered(true);
  };

  return (
    <div className="qrCodes_wrapper">
      <ListingTable
        heading={false}
        columns={columns}
        data={formattedData}
        showButton={false}
        showSearch={false}
        buttonText={isLoading ? "Downloading..." : "Download QR Codes"}
        customActionButton={
          <Button className="cta ms-2" onClick={handleButtonClick}>
            Download QR Codes
          </Button>
        }
        onClick={handleButtonClick}
        extraContent={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              margin: "15px 0px",
            }}
          >
            <input
              type="checkbox"
              id="selectAll"
              onChange={handleSelectAll}
              checked={selectedRows.length === data.length && data.length > 0}
            />
            <label htmlFor="selectAll" style={{ marginLeft: "8px" }}>
              Select All
            </label>
          </div>
        }
      />

      {/* Off-screen QR rendering for download */}
      <div
        style={{
          position: "absolute",
          top: "-9999px",
          left: "-9999px",
          pointerEvents: "none",
        }}
      >
        {selectedRows.map((rnum) => {
          const room = rawData.find((r) => r.rnumber === rnum);
          if (!room) return null;
          return (
            <div
              key={rnum}
              ref={(el) => {
                if (el) qrRefs.current[rnum] = el;
              }}
              style={{
                background: "#ffffff",
                padding: "20px",
                display: "inline-block",
              }}
            >
              <QRCode
                value={room.rnumber}
                size={200}
                bgColor="#ffffff"
                fgColor="#000000"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QrCodesTable;
