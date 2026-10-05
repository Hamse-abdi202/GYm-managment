<<<<<<< HEAD
package helpers


import (
    "fmt"
    "net/smtp"
)
func SendOTPEmail(toEmail string, otp string) error {
    from := "hamseinaarahman80@gmail.com"
    password := "dnxrkihgosvznhlg" 

    smtpHost := "smtp.gmail.com"
    smtpPort := "587"

    toHeader := "To: " + toEmail + "\r\n"
    subject := "Subject: Login OTP Verification Code\r\n"
    mime := "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=\"UTF-8\"\r\n\r\n"

    body := fmt.Sprintf("Your login verification code is: %s\r\nThis code expires in 5 minutes.", otp)

    msg := []byte(toHeader + subject + mime + body)

    auth := smtp.PlainAuth("", from, password, smtpHost)

    err := smtp.SendMail(smtpHost+":"+smtpPort, auth, from, []string{toEmail}, msg)
    if err != nil {
        fmt.Println("SMTP ERROR:", err)
        return err
    }

    return nil
}
=======
    package helpers


    import (
        "fmt"
        "net/smtp"
    )
    func SendOTPEmail(toEmail string, otp string) error {
        from := "hamseinaarahman80@gmail.com"
        password := "dnxrkihgosvznhlg" 

        smtpHost := "smtp.gmail.com"
        smtpPort := "587"

        toHeader := "To: " + toEmail + "\r\n"
        subject := "Subject: Login OTP Verification Code\r\n"
        mime := "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=\"UTF-8\"\r\n\r\n"
//waa message-ka user-ku akhrinayo. 
        body := fmt.Sprintf("Your login verification code is: %s\r\nThis code expires in 5 minutes.", otp)

        msg := []byte(toHeader + subject + mime + body)

        auth := smtp.PlainAuth("", from, password, smtpHost)

        err := smtp.SendMail(smtpHost+":"+smtpPort, auth, from, []string{toEmail}, msg)
        if err != nil {
            fmt.Println("SMTP ERROR:", err)
            return err
        }

        return nil
    }
>>>>>>> 8a10cc5 (update only backend)
