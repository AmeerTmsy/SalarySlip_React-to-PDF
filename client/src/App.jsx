import { useEffect, useRef, useState } from 'react';
import generatePDF from 'react-to-pdf';
import candidates from './datas/employees';
import Logo from './assets/logo.svg';
import Craig from './assets/craig.svg';
// import Stamp from './assets/stamp.svg'
import Stamp from './assets/stamp1.png'

function App() {
  const [currentEmployee, setCurrentEmployee] = useState(candidates[0])
  const targetRef = useRef();

  const handleChangeEmployee = (event) => {
    let employee = candidates.filter(candidate => event.target.value === candidate.employeeId)
    employee = employee[0]
    setCurrentEmployee(employee)
    // console.log(currentEmployee);
    
  }
  useEffect(() => {
  console.log(currentEmployee);
}, [currentEmployee]);
  return (
    <div className='container'>
      <div className='employeeSelectContainer'>
        <div>
          <select className='employeeSelect' name="employeeSelect" id="employeeSelect" value={currentEmployee.employeeId} onChange={handleChangeEmployee}>
            {
              candidates.map((candidate, idx) => (<option key={idx} className='employeeOpti' value={candidate.employeeId}>{candidate.name}</option>))
            }
          </select>
        </div>
        <button className='download' onClick={() => generatePDF(targetRef, { filename: 'page.pdf' })}>Download PDF</button>
      </div>
      <div className='pdf'>
        <div className='a4-page' ref={targetRef} >
          <div className='headerDesign'></div>
          <div className='header2Col'>
            <div className='header2ColPic'>
              <img src={Logo} alt="" />
            </div>
            <div className='header2ColPic'>
              <div className='triang'></div>
            </div>
            <div className='header2ColPic'></div>
          </div>
          <div className="content">
            <div className="dateDiv">
              <h3>May 2, 2025</h3>
            </div>
            <div className="openingMess">
              <h4>Dear {currentEmployee.name},</h4>
              <p>We are delighted to extend an offer for the <b>{currentEmployee.designation} position</b> at
                &nbsp;<b>Euphoricoders Pvt Ltd</b>. After reviewing your qualifications and experience, we believe you
                would be a valuable addition to our team.</p>
            </div>
            <div className="postionDetails">
              <h3>Position Details</h3>
              <ul>
                <li><b>Job Title:</b>&nbsp; {currentEmployee.designation}</li>
                <li><b>Department:</b>&nbsp; {currentEmployee.department}</li>
                <li><b>Start Date:</b>&nbsp; {candidates.dateOfJoining}</li>
                <li><b>Work Location:</b>&nbsp; Euphoricoders Pvt Ltd, {currentEmployee.workLocation}, or other assigned project
                  locations. Remote work may be permitted as per company policy.</li>
                <li><b>Reporting To:</b>&nbsp; Abhinav K</li>
                <li><b>Working Days:</b>&nbsp; Monday to Saturday</li>
                <li><b>Working Hours:</b>&nbsp; {currentEmployee.workingHours}</li>
              </ul>
            </div>
            <div className="CompensationBenefits">
              <h3>Compensation and Benefits</h3>
              <ul>
                <li><b>Salary:</b> ₹{(currentEmployee.netSalary*12)/100000} LPA (Two Lakh Ten Thousand per annum)</li>
                <li><b>Payment Schedule:</b> {currentEmployee.paymentSchedule}</li>
                <li><b>Notice Period:</b> {currentEmployee.noticePeriod}</li>
                <li><b>Benefits:</b>
                  <ul>
                    <li>{currentEmployee.benefits.casualLeave} days of casual leave per year</li>
                    <li>{currentEmployee.benefits.sickLeave} sick leaves per year</li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="Responsibilities">
              <h3>Responsibilities</h3>
              <p>In this role, your primary responsibilities will include, but are not limited to:</p>
              <ul>
                {
                  currentEmployee.responsibilities.map((res, idx)=> (<li key={idx}>{res}</li>))
                }
              </ul>
            </div>
            <div className="ConditionsofEmployment">
              <h3>Conditions of Employment</h3>
              <p>This offer is contingent upon:</p>
              <ul>
                {
                  currentEmployee.conditionsOfEmployment.map((cond, idx)=> (<li key={idx}>{cond}</li>))
                }
              </ul>
            </div>
            <div className="AcceptanceofOffer">
              <h3>Acceptance of Offer</h3>
              <p>Please confirm your acceptance of this offer by signing and returning a copy of this letter by
                <b> {currentEmployee.dateOfJoining}</b>. We are excited about the prospect of having you join our team and look
                forward to your contributions to <b>Euphoricoders Pvt Ltd.</b></p>
              <p>If you have any questions, please do not hesitate to contact us at <b>hr@euphoricoders.com.</b></p>
            </div>
            <div className="AcknowledgmentandAcceptance">
              <h3>Acknowledgment & Acceptance</h3>
              <p>I, {currentEmployee.name}, accept the offer and agree to the abovementioned terms</p>
              <p>Signature:__________</p>
              <p>Date:____________</p>
            </div>
            <div className="StampAndRegard">
              <div>
                <img src={Stamp} alt="" />
              </div>
              <div>
                <h4>Warm regards,</h4>
                <p>Abhinav K <br />
                  HR/Operations Head <br />
                  Euphoricoders Pvt Ltd <br />
                  📞 7907005500 | ✉️ <br />
                  info@euphoricoders.com
                </p>
              </div>
            </div>

          </div>
          <div className="footer">
            <div>
              <p>29, Mahalakshmi Chamber M G Road, Near Trinity Metro Station <br />
                Bangalore, Karnataka <br />
                <b>Ph: +91 79070 05500, www.euphoricoders.com</b></p>
            </div>
            <div>
              <img src={Craig} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
