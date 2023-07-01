import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/widgets/pages/footer.dart';
import 'package:monti_pallidi_website/widgets/pages/pages.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/restaurant_section.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/rooms_section.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/shuttle_service_section.dart';
import 'package:monti_pallidi_website/widgets/smooth_scroll.dart';

class RifugioPage extends StatelessWidget {
  final Function(AppBarState appBarState) onAppBarStateChanged;

  const RifugioPage({
    super.key,
    required this.onAppBarStateChanged,
  });

  @override
  Widget build(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);
    return SmoothScroll(
      onAppBarStateChanged: onAppBarStateChanged,
      builder: (context, controller, physics) => ListView(
        controller: controller,
        physics: physics,
        children: [
          Container(
            padding: EdgeInsets.only(top: mediaQuery.expandedAppBarHeight),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                RoomsSection(),
                RestaurantSection(),
                ShuttleServiceSection(),
                Footer(),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
