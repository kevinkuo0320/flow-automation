import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent } from "@/components/ui/card";
import { Workflow } from "@shared/schema";
import { Bot } from "lucide-react";

interface WelcomeWidgetProps {
  workflows: Workflow[];
}

export default function WelcomeWidget({ workflows }: WelcomeWidgetProps) {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = {
    total: workflows.length,
    active: workflows.filter(w => w.isActive).length
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={mounted ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Card className="bg-primary/5 border-none">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
            >
              <div className="p-3 rounded-full bg-primary/10">
                <Bot className="w-8 h-8 text-primary" />
              </div>
            </motion.div>
            
            <div className="space-y-1">
              <motion.h1 
                className="text-2xl font-bold"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                Welcome back, {user?.username}!
              </motion.h1>
              
              <motion.p
                className="text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                Here's what's happening with your workflows today
              </motion.p>
            </div>
          </div>

          <motion.div 
            className="grid grid-cols-2 gap-4 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="space-y-1">
              <motion.span 
                className="text-4xl font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 260 }}
              >
                {stats.total}
              </motion.span>
              <p className="text-sm text-muted-foreground">Total Workflows</p>
            </div>
            
            <div className="space-y-1">
              <motion.span 
                className="text-4xl font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 260 }}
              >
                {stats.active}
              </motion.span>
              <p className="text-sm text-muted-foreground">Active Workflows</p>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
