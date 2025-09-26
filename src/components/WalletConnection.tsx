import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wallet, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function WalletConnection() {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState("");
  const { toast } = useToast();

  const connectWallet = async () => {
    try {
      if (typeof (window as any).ethereum !== 'undefined') {
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        setAddress(accounts[0]);
        setIsConnected(true);
        toast({
          title: "Wallet Connected",
          description: `Connected to ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`,
        });
      } else {
        toast({
          title: "MetaMask not found",
          description: "Please install MetaMask to connect your wallet",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection failed",
        description: "Failed to connect to wallet",
        variant: "destructive",
      });
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setAddress("");
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    });
  };

  return (
    <Card className="bg-card-gradient border-border/50 backdrop-blur-sm">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Wallet className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Wallet Connection</h3>
        </div>
        
        {!isConnected ? (
          <div className="space-y-4">
            <p className="text-muted-foreground">Connect your MetaMask wallet to view your portfolio</p>
            <Button 
              onClick={connectWallet}
              className="w-full bg-primary-gradient hover:opacity-90 transition-smooth"
            >
              <Wallet className="w-4 h-4 mr-2" />
              Connect MetaMask
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Connected Address</p>
                <p className="font-mono text-sm text-foreground">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(`https://etherscan.io/address/${address}`, '_blank')}
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
            <Button 
              variant="secondary" 
              onClick={disconnectWallet}
              className="w-full"
            >
              Disconnect
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}