import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog.jsx';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { Calendar } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from './ui/popover.jsx'; // Using Popover for date input
import { cn } from '../lib/utils.js';

const AgeVerificationModal = ({ isOpen, onVerify }) => {
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = () => {
    setError('');
    if (!dob) {
      setError('Please enter your date of birth.');
      return;
    }

    const age = calculateAge(dob);
    if (age >= 18) {
      onVerify();
    } else {
      setError('You must be 18 years or older to use NovaSpark.');
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => { /* Prevent closing */ }}>
      <DialogContent className="sm:max-w-[425px] glass-card text-foreground">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <DialogHeader className="text-center">
            <DialogTitle className="text-3xl font-display font-bold gradient-text-purple">Age Verification</DialogTitle>
            <DialogDescription className="text-md text-muted-foreground mt-2">
              To ensure a safe community, please verify your age.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-6">
            <div className="grid gap-2">
              <Label htmlFor="dob" className="text-lg font-medium">Date of Birth</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal h-12 text-base",
                      !dob && "text-muted-foreground"
                    )}
                  >
                    <Calendar className="mr-2 h-5 w-5" />
                    {dob ? new Date(dob).toLocaleDateString() : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 z-[60]">
                  {/* Simplified date picker: In a real app, this would be a full calendar component */}
                  <Input
                    type="date"
                    id="dob"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="h-12 text-base"
                    max={new Date().toISOString().split('T')[0]} // Max date is today
                  />
                </PopoverContent>
              </Popover>
            </div>
            {error && <p className="text-destructive text-sm mt-2">{error}</p>}
          </div>
          <DialogFooter>
            <Button
              variant="gradient"
              onClick={handleSubmit}
              className="w-full text-lg h-12"
            >
              Verify Age
            </Button>
          </DialogFooter>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default AgeVerificationModal;