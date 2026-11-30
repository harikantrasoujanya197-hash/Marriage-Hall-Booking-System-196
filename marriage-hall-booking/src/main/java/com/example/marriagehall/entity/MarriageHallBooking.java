package com.example.marriagehall.entity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.math.BigDecimal;
@Entity
@Table(name="MarriageHallBookings")
public class MarriageHallBooking {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="BookingID") private Integer bookingId;
  @Column(name="CustomerName", nullable=false, length=100) private String customerName;
  @Column(name="HallName", nullable=false, length=100) private String hallName;
  @Column(name="EventDate", nullable=false) private LocalDate eventDate;
  @Column(name="HallCapacity", nullable=false) private Integer hallCapacity;
  @Column(name="RentAmount", nullable=false, precision=10, scale=2) private BigDecimal rentAmount;
  @Column(name="BookingStatus", nullable=false, length=20) private String bookingStatus;
  public Integer getBookingId(){return bookingId;} public void setBookingId(Integer v){bookingId=v;}
  public String getCustomerName(){return customerName;} public void setCustomerName(String v){customerName=v;}
  public String getHallName(){return hallName;} public void setHallName(String v){hallName=v;}
  public LocalDate getEventDate(){return eventDate;} public void setEventDate(LocalDate v){eventDate=v;}
  public Integer getHallCapacity(){return hallCapacity;} public void setHallCapacity(Integer v){hallCapacity=v;}
  public BigDecimal getRentAmount(){return rentAmount;} public void setRentAmount(BigDecimal v){rentAmount=v;}
  public String getBookingStatus(){return bookingStatus;} public void setBookingStatus(String v){bookingStatus=v;}
}
