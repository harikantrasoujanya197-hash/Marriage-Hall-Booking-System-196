package com.example.marriagehall.dto;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.math.BigDecimal;
public class HallBookingDTO {
  private Integer bookingId;
  @NotBlank @Size(max=100) private String customerName;
  @NotBlank @Size(max=100) private String hallName;
  @NotNull @FutureOrPresent private LocalDate eventDate;
  @NotNull @Min(51) private Integer hallCapacity;
  @NotNull @DecimalMin(value="0.01") private BigDecimal rentAmount;
  @NotBlank
@Pattern(regexp="(?i)^(CONFIRMED|PENDING|CANCELLED)$")
private String bookingStatus;
  public Integer getBookingId(){return bookingId;} public void setBookingId(Integer v){bookingId=v;}
  public String getCustomerName(){return customerName;} public void setCustomerName(String v){customerName=v;}
  public String getHallName(){return hallName;} public void setHallName(String v){hallName=v;}
  public LocalDate getEventDate(){return eventDate;} public void setEventDate(LocalDate v){eventDate=v;}
  public Integer getHallCapacity(){return hallCapacity;} public void setHallCapacity(Integer v){hallCapacity=v;}
  public BigDecimal getRentAmount(){return rentAmount;} public void setRentAmount(BigDecimal v){rentAmount=v;}
  public String getBookingStatus(){return bookingStatus;} public void setBookingStatus(String v){bookingStatus=v;}
}
