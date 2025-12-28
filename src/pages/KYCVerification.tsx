import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Shield, Upload, CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function KYCVerification() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    nationality: '',
    address: '',
    city: '',
    postalCode: '',
    idType: 'passport',
  });

  const handleSubmit = () => {
    toast.success('KYC verification submitted! Waiting for admin approval.');
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text">KYC Verification</h1>
          <p className="text-gray-400">Complete your identity verification to unlock full features</p>
        </div>

        {/* Progress Steps */}
        <Card className="glass-strong p-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Personal Info' },
              { num: 2, label: 'Documents' },
              { num: 3, label: 'Selfie' },
              { num: 4, label: 'Review' },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center">
                <div className={`flex flex-col items-center ${step >= s.num ? 'opacity-100' : 'opacity-50'}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    step >= s.num ? 'bg-purple-500' : 'bg-gray-700'
                  }`}>
                    {step > s.num ? <CheckCircle className="w-6 h-6" /> : <span className="font-bold">{s.num}</span>}
                  </div>
                  <p className="text-xs mt-2">{s.label}</p>
                </div>
                {idx < 3 && (
                  <div className={`w-16 h-1 mx-2 ${step > s.num ? 'bg-purple-500' : 'bg-gray-700'}`} />
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Step 1: Personal Information */}
        {step === 1 && (
          <Card className="glass-strong p-6 space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Personal Information</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>First Name</Label>
                <Input
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="glass"
                />
              </div>
              <div>
                <Label>Last Name</Label>
                <Input
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="glass"
                />
              </div>
            </div>

            <div>
              <Label>Date of Birth</Label>
              <Input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className="glass"
              />
            </div>

            <div>
              <Label>Nationality</Label>
              <Select value={formData.nationality} onValueChange={(v) => setFormData({ ...formData, nationality: v })}>
                <SelectTrigger className="glass">
                  <SelectValue placeholder="Select nationality" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="cn">China</SelectItem>
                  <SelectItem value="jp">Japan</SelectItem>
                  <SelectItem value="kr">South Korea</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Address</Label>
              <Input
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="glass"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>City</Label>
                <Input
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="glass"
                />
              </div>
              <div>
                <Label>Postal Code</Label>
                <Input
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="glass"
                />
              </div>
            </div>

            <Button
              onClick={() => setStep(2)}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
            >
              Continue to Documents
            </Button>
          </Card>
        )}

        {/* Step 2: Document Upload */}
        {step === 2 && (
          <Card className="glass-strong p-6 space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Identity Documents</h2>

            <div>
              <Label>Document Type</Label>
              <Select value={formData.idType} onValueChange={(v) => setFormData({ ...formData, idType: v })}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="id_card">National ID Card</SelectItem>
                  <SelectItem value="drivers_license">Driver's License</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Card className="glass p-6 text-center border-2 border-dashed border-gray-600 hover:border-purple-500 transition-all cursor-pointer">
                <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                <p className="text-white font-semibold">Upload Front Side</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                <Input type="file" className="hidden" />
              </Card>

              <Card className="glass p-6 text-center border-2 border-dashed border-gray-600 hover:border-purple-500 transition-all cursor-pointer">
                <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                <p className="text-white font-semibold">Upload Back Side</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                <Input type="file" className="hidden" />
              </Card>
            </div>

            <div className="flex space-x-2">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500"
              >
                Continue to Selfie
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Selfie Verification */}
        {step === 3 && (
          <Card className="glass-strong p-6 space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Selfie Verification</h2>

            <Card className="glass p-8 text-center border-2 border-dashed border-gray-600">
              <div className="w-32 h-32 mx-auto rounded-full bg-gray-700 flex items-center justify-center mb-4">
                <Upload className="w-16 h-16 text-gray-400" />
              </div>
              <p className="text-white font-semibold mb-2">Take a Selfie</p>
              <p className="text-sm text-gray-400 mb-4">
                Hold your ID document next to your face
              </p>
              <Button className="bg-purple-500 hover:bg-purple-600">
                Open Camera
              </Button>
            </Card>

            <div className="flex space-x-2">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500"
              >
                Submit for Review
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Submitted */}
        {step === 4 && (
          <Card className="glass-strong p-8 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-yellow-500/20 flex items-center justify-center mb-4">
              <Clock className="w-10 h-10 text-yellow-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Verification Submitted!</h2>
            <p className="text-gray-400 mb-6">
              Your KYC application is under review. This usually takes 24-48 hours.
            </p>
            <Badge className="bg-yellow-500 text-black">Pending Admin Approval</Badge>
          </Card>
        )}
      </div>
    </div>
  );
}
