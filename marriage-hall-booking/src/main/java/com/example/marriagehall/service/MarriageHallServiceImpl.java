package com.example.marriagehall.service;
import com.example.marriagehall.dto.HallBookingDTO; import com.example.marriagehall.entity.MarriageHallBooking;
import com.example.marriagehall.exception.ConflictException; import com.example.marriagehall.exception.NotFoundException; import com.example.marriagehall.repository.MarriageHallRepository;
import org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate; import java.util.List; import java.util.stream.Collectors;
@Service
@Transactional
public class MarriageHallServiceImpl implements MarriageHallService {
 private final MarriageHallRepository repo; public MarriageHallServiceImpl(MarriageHallRepository repo){this.repo=repo;}
 public HallBookingDTO create(HallBookingDTO dto){checkConflict(dto,null); MarriageHallBooking entity=fromDto(dto); return toDto(repo.save(entity));}
 @Transactional(readOnly=true) public List<HallBookingDTO> getAll(){return repo.findAll().stream().map(this::toDto).collect(Collectors.toList());}
 @Transactional(readOnly=true) public HallBookingDTO getById(Integer id){return toDto(repo.findById(id).orElseThrow(()->new NotFoundException("Booking id "+id+" not found")));}
 public HallBookingDTO update(Integer id,HallBookingDTO dto){MarriageHallBooking old=repo.findById(id).orElseThrow(()->new NotFoundException("Booking id "+id+" not found")); checkConflict(dto,id); old.setCustomerName(dto.getCustomerName());old.setHallName(dto.getHallName());old.setEventDate(dto.getEventDate());old.setHallCapacity(dto.getHallCapacity());old.setRentAmount(dto.getRentAmount());old.setBookingStatus(dto.getBookingStatus().toUpperCase());return toDto(repo.save(old));}
 public void delete(Integer id){if(!repo.existsById(id))throw new NotFoundException("Booking id "+id+" not found");repo.deleteById(id);}
 @Transactional(readOnly=true) public List<HallBookingDTO> reportDates(LocalDate start,LocalDate end){if(start.isAfter(end))throw new IllegalArgumentException("Start date must be on or before end date");return repo.findByEventDateBetween(start,end).stream().map(this::toDto).collect(Collectors.toList());}
 @Transactional(readOnly=true) public List<HallBookingDTO> reportCapacity(Integer min){return repo.findByHallCapacityGreaterThanEqual(min).stream().map(this::toDto).collect(Collectors.toList());}
 @Transactional(readOnly=true) public List<HallBookingDTO> reportStatus(String status){return repo.findByBookingStatusIgnoreCase(status).stream().map(this::toDto).collect(Collectors.toList());}
 private void checkConflict(HallBookingDTO dto,Integer excludeId){if("CANCELLED".equalsIgnoreCase(dto.getBookingStatus()))return; for(MarriageHallBooking existing:repo.findByHallNameIgnoreCaseAndEventDate(dto.getHallName(),dto.getEventDate())){if(!"CANCELLED".equalsIgnoreCase(existing.getBookingStatus()) && (excludeId==null||!excludeId.equals(existing.getBookingId())))throw new ConflictException("This hall already has a non-cancelled booking on the selected date.");}}
 private MarriageHallBooking fromDto(HallBookingDTO d){MarriageHallBooking e=new MarriageHallBooking();e.setCustomerName(d.getCustomerName().trim());e.setHallName(d.getHallName().trim());e.setEventDate(d.getEventDate());e.setHallCapacity(d.getHallCapacity());e.setRentAmount(d.getRentAmount());e.setBookingStatus(d.getBookingStatus().toUpperCase());return e;}
 private HallBookingDTO toDto(MarriageHallBooking e){HallBookingDTO d=new HallBookingDTO();d.setBookingId(e.getBookingId());d.setCustomerName(e.getCustomerName());d.setHallName(e.getHallName());d.setEventDate(e.getEventDate());d.setHallCapacity(e.getHallCapacity());d.setRentAmount(e.getRentAmount());d.setBookingStatus(e.getBookingStatus());return d;}
}
