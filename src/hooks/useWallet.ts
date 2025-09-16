import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { WalletState } from '@/types';
import { AVALANCHE_CHAIN_ID, AVALANCHE_CHAIN_CONFIG } from '@/utils/constants';

export const useWallet = () => {
  const [walletState, setWalletState] = useState<WalletState>({
    account: null,
    provider: null,
    isConnecting: false,
    error: null,
    isConnected: false
  });

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          setWalletState(prev => ({
            ...prev,
            account: accounts[0].address,
            provider,
            isConnected: true
          }));
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      setWalletState(prev => ({
        ...prev,
        error: 'Please install MetaMask or another Web3 wallet'
      }));
      return;
    }

    setWalletState(prev => ({ ...prev, isConnecting: true, error: null }));

    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      setWalletState(prev => ({
        ...prev,
        account: address,
        provider,
        isConnected: true
      }));
      
      // Switch to Avalanche Network if needed
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: AVALANCHE_CHAIN_ID }],
        });
      } catch (switchError: any) {
        // Chain doesn't exist, add it
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [AVALANCHE_CHAIN_CONFIG]
          });
        }
      }
    } catch (error: any) {
      setWalletState(prev => ({
        ...prev,
        error: 'Failed to connect wallet: ' + error.message
      }));
    } finally {
      setWalletState(prev => ({ ...prev, isConnecting: false }));
    }
  };

  const disconnectWallet = () => {
    setWalletState({
      account: null,
      provider: null,
      isConnecting: false,
      error: null,
      isConnected: false
    });
  };

  const formatAddress = (address: string | null): string => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    formatAddress
  };
};

