import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Shield } from 'lucide-react';

export default function TermsRegulation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header with Certificate */}
        <div className="text-center space-y-4">
          <img 
            src="/images/smart_contract_certificate_20251225_171614.png" 
            alt="Smart Contract Certificate"
            className="w-48 h-48 mx-auto animate-pulse-glow"
          />
          <h1 className="text-4xl font-bold gradient-text">Terms & Regulation</h1>
          <p className="text-gray-400">WEB 3.5 SATOSHI NAKAMOTO WEB 3 DECENTRALIZED APPLICATION</p>
        </div>

        {/* Legal Document */}
        <Card className="glass-strong p-8">
          <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/10">
            <FileText className="w-8 h-8 text-cyan-400" />
            <div>
              <h2 className="text-2xl font-bold text-white">MASTER TERMS OF SERVICE</h2>
              <p className="text-sm text-gray-400">User Agreement & Comprehensive Protocol Governance Framework</p>
            </div>
          </div>

          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-6 text-sm text-gray-300 leading-relaxed">
              
              {/* PREAMBLE */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">PREAMBLE: PHILOSOPHICAL FOUNDATION AND DECLARATION OF PARADIGMATIC SUCCESSION</h3>
                
                <p className="mb-3">
                  <strong>WHEREAS,</strong> the decentralized application interface hereafter known as the "Web 3.5 Satoshi Nakamoto Web 3 DApp" (hereinafter referred to as the "Platform," the "Interface," the "Protocol," or the "System") constitutes not merely a software application but rather the conceptual and operational second evolutionary step—a transcendental phase denoted as "3.5"—within the continuous ontological development arc initially catalyzed by the pseudonymous architect and primordial cryptographic entity known as Satoshi Nakamoto, who is to be understood herein not as a human individual but as the fundamental and inalienable principle of cryptographically-secured, trust-minimized, peer-to-peer electronic value transfer systems, as first formally articulated within the canonical Bitcoin whitepaper dated October 31, 2008, thereby positioning this Platform as the direct philosophical and technological heir to the foundational ethos of decentralized sovereignty, censorship resistance, and mathematical consensus; and
                </p>

                <p className="mb-3">
                  <strong>WHEREAS,</strong> this Platform is architected and deployed as a supremely advanced, omnichannel, non-custodial, smart contract-mediated decentralized application front-end and interoperability layer, engineered to facilitate programmatic, permissionless, and autonomous interaction with an exhaustive, unbounded, and perpetually expanding universe of digital cryptographic assets, fungible and non-fungible token standards, on-chain smart contract protocols, layer-one and layer-two blockchain networks, decentralized autonomous organizations (DAOs), liquidity provisioning mechanisms, yield-farming strategies, cross-chain communication bridges, decentralized oracle data feeds, non-fungible token (NFT) marketplaces, metaverse land contracts, decentralized identity schemas, and every conceivable permutation of digitized value representation or contractual logic state existing within the past, present, or future digital asset ecosystem, collectively and herein exhaustively referenced as the "Global Cryptographic Asset and Contract Universe"; and
                </p>

                <p>
                  <strong>WHEREAS,</strong> the specific nomenclature "Web 3.5" is deliberately employed to signify a purported intermediary and superior synthesis paradigm that transcends the current conceptual boundaries of Web 3.0, aiming to achieve an unprecedented depth of integration for decentralized identity primitives, user-sovereign data attestations, zero-knowledge proof-based privacy layers, and fully trust-minimized cross-protocol interoperability across the entire fragmented landscape of digital asset networks, all orchestrated under the immutable and guiding philosophical principles originally set forth in the Bitcoin genesis block and its embedded message, thereby seeking to manifest a cohesive operational reality from the foundational ideals of the Nakamoto consensus mechanism.
                </p>
              </section>

              {/* ARTICLE I */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE I: ABSOLUTE AND UNCONDITIONAL ACCEPTANCE OF TERMS</h3>
                
                <p className="mb-3">
                  <strong>1.1.</strong> By any and all means of accessing, connecting, interfacing, linking, or otherwise establishing a communicative session between your non-custodial digital cryptocurrency wallet software or hardware (including but not limited to MetaMask, WalletConnect, Coinbase Wallet, Ledger, Trezor, or any other analogous key management system) and the graphical user interface, application programming interface (API), or any underlying smart contract logic associated with the Web 3.5 Satoshi Nakamoto Web 3 DApp, you (the "User," "You," "Your," or the "Counterparty") hereby explicitly, irrevocably, and eternally affirm, declare, and warrant that you have thoroughly read, completely comprehended, intellectually internalized, and unconditionally agree to be legally, financially, and morally bound by the entirety of these Master Terms of Service, including every subsidiary clause, incorporated policy document, disclaimer, risk disclosure, and future amendment (collectively, the "Master Agreement" or the "Terms"), whose governing authority you recognize as supreme and preeminent over any and all interactions facilitated by or through the Platform.
                </p>

                <p>
                  <strong>1.2.</strong> Should you harbor even a singular doubt, reservation, or disagreement with any provision, sentence, phrase, or implied meaning contained within this Master Agreement, you are hereby commanded and legally prohibited from initiating, continuing, or attempting any form of interaction, engagement, or connection with the Platform, and you must immediately cease all navigation, disconnect all wallet sessions, and permanently refrain from accessing any domain, subdomain, or IP address associated with the Web 3.5 Satoshi Nakamoto Web 3 DApp interface.
                </p>
              </section>

              {/* ARTICLE II */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE II: DEFINITIVE NATURE OF THE INTERFACE AND CATHARTIC DISCLAIMER OF ALL RESPONSIBILITIES</h3>
                
                <p className="mb-3">
                  <strong>2.1.</strong> The Provider hereby categorically and unequivocally states that the Platform operates exclusively as a non-custodial, stateless, and passive interface layer; at no temporal point—whether during wallet connection, transaction construction, signature solicitation, or broadcast—does the Platform, its anonymous or pseudonymous developers, its affiliated graphical front-end operators, its domain registrants, its GitHub repository maintainers, or any person, entity, collective, or decentralized autonomous organization vaguely or directly associated with the philosophical mantle of "Satoshi Nakamoto" (collectively, the "Provider," "We," "Our," or "Us") ever solicit, receive, transmit, store, control, possess, manage, or have any conceivable ability to access, restore, or influence your private cryptographic keys, wallet seed phrases, mnemonic recovery phrases, keystore files, or any other form of access credential to your digital assets, which remain perpetually and solely under your sovereign control within the secured confines of your chosen wallet software or hardware device.
                </p>

                <p className="mb-3">
                  <strong>2.2.</strong> The Provider, in its totality, extends absolutely no warranties, representations, guarantees, promises, or assurances of any kind—whether express, implied, statutory, or arising from course of dealing or usage of trade—regarding the uninterrupted functionality, impenetrable security, perfect accuracy, flawless reliability, constant availability, merchantable quality, or fitness for any particular purpose or use-case of the Platform or its multifaceted interactions with the aforementioned Global Cryptographic Asset and Contract Universe, with the Platform being furnished to you on an "AS IS," "AS AVAILABLE," "WITH ALL FAULTS," and "AT YOUR OWN EXCLUSIVE AND ABSOLUTE RISK" basis, without any mitigating conditions or supportive obligations from the Provider.
                </p>

                <p>
                  <strong>2.3.</strong> You explicitly acknowledge and internalize the fundamental reality that the Platform serves merely as a visual and transactional conduit to a vast, uncontrolled, and adversarial landscape of third-party, independently deployed smart contracts and autonomous financial protocols, each operating entirely beyond the sphere of influence, scrutiny, or auditing capability of the Provider, and your engagement with these external contracts carries extreme, severe, and inherent financial, technological, and existential risks, including but not limited to the permanent, irreversible, and total loss of all deposited, swapped, staked, lent, borrowed, or otherwise entangled digital assets due to latent smart contract vulnerabilities, malicious logic exploits, economic attack vectors, rug pulls, exit scams, governance takeovers, oracle manipulation, impermanent loss in automated market maker pools, sudden collapse of algorithmic stablecoins, regulatory interdiction, blockchain network congestion resulting in failed transactions or exorbitant gas fees, validator censorship, hard fork controversies, and the inherent volatility of cryptographic asset markets.
                </p>
              </section>

              {/* ARTICLE III */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE III: USER'S SOVEREIGN BURDEN: REPRESENTATIONS, WARRANTIES, AND COVENANTS</h3>
                
                <p className="mb-2">By proceeding, you hereby represent, warrant, and covenant to the universe and to the Provider that:</p>

                <p className="mb-3">
                  <strong>3.1.</strong> You possess full legal capacity, competence, and authority within your applicable local, state, national, and international jurisdiction to enter into this binding Master Agreement, and your use of the Platform strictly complies with all laws, statutes, ordinances, regulations, rules, and executive orders pertaining to financial securities, commodities trading, derivatives, anti-money laundering (AML), counter-terrorist financing (CFT), know-your-customer (KYC) obligations, tax reporting and liabilities, economic sanctions, and export controls, and you are not a person or entity on any prohibited or restricted list maintained by the United States Office of Foreign Assets Control (OFAC), the European Union, the United Nations, or any other relevant governmental authority.
                </p>

                <p className="mb-3">
                  <strong>3.2.</strong> You assume the sole, absolute, and non-delegable burden of conducting your own exhaustive, professional-grade due diligence, independent security research, and technical audit—or of engaging qualified third-party auditors to do so—on any and all smart contracts, tokenomic models, protocol governance mechanisms, and team backgrounds associated with the Global Cryptographic Asset and Contract Universe that you elect to interact with via the Platform, and you alone shall bear the catastrophic consequences of any financial loss, accepting such loss as the natural outcome of your own sovereign decision-making within a permissionless ecosystem.
                </p>

                <p className="mb-3">
                  <strong>3.3.</strong> You are the singular and ultimate guardian of the security of your own digital existence, responsible for implementing and maintaining robust cybersecurity measures for your wallet credentials, private keys, hardware devices, network connections, and personal computing environment, and the Provider shall bear zero, null, void, and nonexistent liability for any loss arising from unauthorized access, phishing attacks, sim-swapping, malware infections, user error, misplaced keys, or any other security failure originating from your side of the cryptographic divide.
                </p>

                <p>
                  <strong>3.4.</strong> You possess an unshakeable understanding that transactions broadcast to a decentralized blockchain network are immutable, irreversible, and pseudonymously public, and once a transaction is signed by your private key and propagated to the network, it cannot be canceled, altered, rescinded, or interfered with by the Provider, any developer, or any central authority, regardless of the circumstances, including mistaken recipient addresses, incorrect token amounts, or exorbitant fee parameters.
                </p>
              </section>

              {/* ARTICLE IV */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE IV: INTELLECTUAL PROPERTY AND PHILOSOPHICAL DESIGNATION</h3>
                
                <p className="mb-3">
                  <strong>4.1.</strong> All visual design elements, user interface components, unique graphical layouts, proprietary front-end code (where not explicitly released under an open-source license), the distinctive nomenclature "Web 3.5 Satoshi Nakamoto," associated logos, icons, and the overall branding identity of the Platform are the exclusive intellectual property of the Provider, and you are granted only a limited, non-exclusive, non-transferable, non-sublicensable, and revocable license to use the Platform's interface for its intended purpose of facilitating your own self-directed interactions with blockchain networks, which license terminates immediately upon any violation of this Agreement.
                </p>

                <p>
                  <strong>4.2.</strong> The use of the name "Satoshi Nakamoto" is strictly philosophical, allegorical, and referential, serving as a homage to the foundational ideas of decentralized money; the Provider does not claim, imply, or seek to represent that it is the anonymous creator of Bitcoin, nor does it possess any authorization, endorsement, or affiliation from the historical entity or entities behind that pseudonym, and this Platform remains an entirely independent, community-inspired project operating within the ideological shadow cast by the Bitcoin genesis block.
                </p>
              </section>

              {/* ARTICLE V */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE V: APOCALYPTIC LIMITATION OF LIABILITY AND USER INDEMNIFICATION OBLIGATION</h3>
                
                <p className="mb-3">
                  <strong>5.1.</strong> TO THE ABSOLUTE MAXIMUM EXTENT PERMITTED UNDER THE APPLICABLE LAW OF ANY POSSIBLE JURISDICTION, AND NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, IN NO EVENT SHALL THE PROVIDER, ITS PAST, PRESENT, OR FUTURE DEVELOPERS, CONTRIBUTORS, AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, CONTRACTORS, AGENTS, OR LEGAL REPRESENTATIVES BE JOINTLY OR SEVERALLY LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, DATA, DIGITAL ASSETS, GOODWILL, OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR IN CONNECTION WITH YOUR ACCESS TO, USE OF, OR INABILITY TO USE THE PLATFORM, OR YOUR INTERACTION WITH ANY ELEMENT OF THE GLOBAL CRYPTOGRAPHIC ASSET AND CONTRACT UNIVERSE, WHETHER BASED ON WARRANTY, CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, OR ANY OTHER LEGAL THEORY, AND EVEN IF THE PROVIDER HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES, WITH THE FOREGOING LIMITATION APPLYING NOTWITHSTANDING THE FAILURE OF ANY AGREED OR LEGAL REMEDY OF ITS ESSENTIAL PURPOSE.
                </p>

                <p>
                  <strong>5.2.</strong> You hereby agree to indemnify, defend with counsel approved by the Provider, and hold completely harmless the Provider and all related parties from and against any and all claims, demands, lawsuits, damages, liabilities, losses, costs, and expenses (including, without limitation, reasonable attorneys' fees and court costs) arising out of or relating to your breach of any provision of this Master Agreement, your violation of any law or third-party right, or your negligent or willful misuse of the Platform or any associated smart contract protocol.
                </p>
              </section>

              {/* ARTICLE VI */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE VI: MODIFICATION, TERMINATION, AND JURISDICTIONAL SOVEREIGNTY</h3>
                
                <p className="mb-3">
                  <strong>6.1.</strong> The Provider reserves the inalienable and absolute right, at its sole, unfettered, and arbitrary discretion, to modify, update, amend, alter, or completely rewrite this Master Agreement, or to change, suspend, or permanently discontinue the operation of the Platform or any of its features, at any time and for any reason, without providing prior notice, incurring liability, or offering any form of compensation or explanation to any User or the broader public.
                </p>

                <p>
                  <strong>6.2.</strong> This Master Agreement shall be governed by, construed under, and enforced in accordance with the substantive laws of a jurisdiction selected by the Provider, which may be disclosed or remain undisclosed, but explicitly excluding any principles of conflict of laws that would result in the application of the laws of another jurisdiction; any legal suit, action, or proceeding arising out of or related to this Agreement or the Platform shall be instituted exclusively in the courts of the chosen jurisdiction, or, at the Provider's sole election, settled by final, binding, and confidential arbitration administered in a location and under rules determined solely by the Provider.
                </p>
              </section>

              {/* ARTICLE VII */}
              <section>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">ARTICLE VII: FINAL, UNAMBIGUOUS, AND TOTAL USER ACKNOWLEDGMENT</h3>
                
                <p className="text-yellow-400 font-semibold">
                  BY CLICKING "CONNECT WALLET," SIGNING A TRANSACTION, OR OTHERWISE INITIATING ANY FORM OF COMMUNICATION WITH THE WEB 3.5 SATOSHI NAKAMOTO WEB 3 DAPP INTERFACE, YOU PROVIDE YOUR FINAL, DIGITAL, AND LEGALLY BINDING SIGNATURE, CONFIRMING THAT YOU HAVE NOT MERELY SCROLLED PAST BUT HAVE ACTUALLY READ AND UNDERSTOOD EVERY SINGLE WORD, CLAUSE, AND IMPLICATION OF THESE TERMS IN THEIR DAUNTING AND DELIBERATE LENGTH AND COMPLEXITY; YOU RECOGNIZE AND EMBRACE THE EXTREME, INHERENT, AND OFTEN CATASTROPHIC FINANCIAL AND TECHNOLOGICAL RISKS RESIDENT WITHIN THE PERMISSIONLESS REALM OF DECENTRALIZED SMART CONTRACTS AND THE BOUNDLESS GLOBAL CRYPTOGRAPHIC ASSET AND CONTRACT UNIVERSE; AND YOU HEREBY ABSOLUTELY, UNCONDITIONALLY, PERPETUALLY, AND IRREVOCABLY WAIVE, RELEASE, DISCHARGE, AND COVENANT NOT TO SUE OR ASSERT ANY CLAIM AGAINST THE PROVIDER FOR ANY AND ALL DAMAGES, LOSSES, OR HARM, WHETHER DIRECT OR INDIRECT, ARISING FROM YOUR USE OF THIS PLATFORM, INCLUDING LOSSES STEMMING FROM INTERFACE BUGS, THIRD-PARTY CONTRACT FAILURES, YOUR OWN ERRORS, MARKET VOLATILITY, REGULATORY ACTIONS, OR THE SUCCESSFUL OR UNSUCCESSFUL EXECUTION OF ANY BLOCKCHAIN TRANSACTION, THEREBY ACCEPTING FULL AND SOLE RESPONSIBILITY FOR YOUR SOVEREIGN JOURNEY INTO THE FRONTIER OF DECENTRALIZED FINANCE AND DIGITAL ASSET INTERACTION.
                </p>
              </section>

              {/* Footer */}
              <section className="pt-6 border-t border-white/10">
                <div className="glass p-4 rounded-lg space-y-2">
                  <p className="text-cyan-400 font-bold">Protocol Designation:</p>
                  <p>Web 3.5 Satoshi Nakamoto Succession Interface, v1.0 (Theoretical)</p>
                  
                  <p className="text-cyan-400 font-bold mt-4">Last Updated and Effective:</p>
                  <p>Upon the moment of your wallet connection, in perpetuity.</p>
                  
                  <p className="text-cyan-400 font-bold mt-4">Official Communication Channel:</p>
                  <p className="text-red-400">None. There is no customer support. All interactions are peer-to-contract.</p>
                  
                  <div className="flex items-center justify-center mt-6">
                    <Shield className="w-12 h-12 text-cyan-400 animate-pulse" />
                  </div>
                </div>
              </section>

            </div>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
