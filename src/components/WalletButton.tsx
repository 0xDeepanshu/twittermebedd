"use client";

import { useWalletModalState } from "@solana/react-hooks";
import React, { useEffect, useMemo, useRef } from "react";
import { WalletIcon } from "./Icons";

export const WalletButton = () => {
  const {
    wallet,
    connectors,
    connect,
    disconnect,
    isReady,
    isOpen,
    toggle,
    close,
  } = useWalletModalState();

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        if (isOpen) close();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, close]);

  const content = useMemo(() => {
    if (wallet?.account.address) {
      const addr = wallet.account.address.toString();
      return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
    }
    return "Connect Wallet";
  }, [wallet]);

  if (!isReady) {
    return (
      <div
        className="glass-button w-[140px] h-9 animate-pulse"
        style={{ borderRadius: "var(--radius-pill)" }}
      />
    );
  }

  const handleMainClick = () => {
    if (wallet) {
      disconnect();
    } else {
      toggle();
    }
  };

  const handleSelectConnector = async (connectorId: string) => {
    try {
      await connect(connectorId);
      close();
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={handleMainClick}
        className="glass-button flex items-center gap-2 px-4 py-2 text-[13px] font-medium"
        style={{ borderRadius: "var(--radius-pill)" }}
      >
        <WalletIcon />
        <span>{content}</span>
      </button>

      {isOpen && !wallet && (
        <div
          className="glass-panel absolute right-0 mt-2 min-w-[200px] overflow-hidden p-1.5 animate-fade-in-up"
          style={{
            zIndex: 100,
            background: "rgba(15, 18, 24, 0.95)",
            border: "1px solid var(--border-glass-hover)",
          }}
        >
          <div
            className="mb-1.5 px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            style={{ color: "var(--text-muted)" }}
          >
            Select Wallet
          </div>
          <div className="flex flex-col gap-1">
            {connectors.length > 0 ? (
              connectors.map((connector) => (
                <button
                  key={connector.id}
                  type="button"
                  onClick={() => handleSelectConnector(connector.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px] transition-colors hover:bg-white/5"
                >
                  {connector.icon && (
                    <img
                      src={connector.icon}
                      alt={connector.name}
                      className="h-5 w-5 rounded"
                    />
                  )}
                  <span className="font-medium">{connector.name}</span>
                </button>
              ))
            ) : (
              <div
                className="px-3 py-4 text-center text-[12px]"
                style={{ color: "var(--text-muted)" }}
              >
                No wallets found.
                <br />
                Please install a Solana wallet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
